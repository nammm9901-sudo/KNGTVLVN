const QUESTIONS_LIST_KEY = 'ap_luc_hoc_tap:questions:v1';
const ANSWERED_SET_KEY = 'ap_luc_hoc_tap:questions_answered:v1';
const MAX_QUESTIONS_STORED = 200;
const MIN_QUESTION_LENGTH = 5;
const MAX_QUESTION_LENGTH = 500;

// Mirrors src/lib/questionSchema.ts because Vercel serverless functions run standalone.
const ALLOWED_TOPICS = ['noi-tai', 'ngoai-tai', 'xa-hoi', 'bien-phap', 'khac'] as const;
type TopicId = (typeof ALLOWED_TOPICS)[number];
const TOPIC_SET = new Set<string>(ALLOWED_TOPICS);
const QUESTION_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

function isValidTopic(value: unknown): value is TopicId {
  return typeof value === 'string' && TOPIC_SET.has(value);
}

interface UpstashCredentials {
  url: string;
  token: string;
}

interface StoredQuestion {
  id: string;
  content: string;
  topic: TopicId;
  createdAt: string;
}

function getEnv(): Record<string, string | undefined> {
  return (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
}

function getUpstashCredentials(): UpstashCredentials | null {
  const env = getEnv();
  const url = (env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL || '').trim().replace(/\/+$/, '');
  const token = (env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN || '').trim();
  if (!url || !token) return null;
  return { url, token };
}

function normalizeContent(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function createQuestionId(): string {
  if (typeof globalThis.crypto?.randomUUID === 'function') {
    return globalThis.crypto.randomUUID();
  }
  return `q_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
}

async function runUpstashPipeline(creds: UpstashCredentials, commands: (string | number)[][]) {
  const response = await fetch(`${creds.url}/pipeline`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(commands),
  });
  if (!response.ok) {
    throw new Error(`Upstash HTTP ${response.status}`);
  }
  return (await response.json()) as { result?: unknown; error?: string }[];
}

function jsonNoStore(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

export async function GET(): Promise<Response> {
  const creds = getUpstashCredentials();
  if (!creds) {
    return jsonNoStore(
      {
        configured: false,
        error: 'Chưa kết nối Upstash Redis trong Vercel Storage.',
      },
      503,
    );
  }

  try {
    const [listItem, answeredItem] = await runUpstashPipeline(creds, [
      ['LRANGE', QUESTIONS_LIST_KEY, 0, MAX_QUESTIONS_STORED - 1],
      ['SMEMBERS', ANSWERED_SET_KEY],
    ]);
    if (listItem?.error || answeredItem?.error) {
      throw new Error(listItem?.error || answeredItem?.error || 'Upstash error');
    }

    const answeredSet = new Set<string>(
      Array.isArray(answeredItem?.result) ? answeredItem.result.map((v) => String(v)) : [],
    );

    const questions: (StoredQuestion & { answered: boolean })[] = [];
    if (Array.isArray(listItem?.result)) {
      for (const rawEntry of listItem.result) {
        try {
          const parsed = JSON.parse(String(rawEntry)) as Partial<StoredQuestion>;
          if (
            typeof parsed.id === 'string' &&
            QUESTION_ID_REGEX.test(parsed.id) &&
            typeof parsed.content === 'string' &&
            typeof parsed.createdAt === 'string'
          ) {
            const topic: TopicId = isValidTopic(parsed.topic) ? parsed.topic : 'khac';
            questions.push({
              id: parsed.id,
              content: parsed.content,
              topic,
              createdAt: parsed.createdAt,
              answered: answeredSet.has(parsed.id),
            });
          }
        } catch {
          // Skip malformed entries rather than breaking the whole Q&A feed.
        }
      }
    }

    return jsonNoStore({
      configured: true,
      updatedAt: new Date().toISOString(),
      questions,
    });
  } catch {
    return jsonNoStore(
      {
        configured: true,
        error: 'Không đọc được danh sách câu hỏi từ Upstash Redis.',
      },
      502,
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  const creds = getUpstashCredentials();
  if (!creds) {
    return jsonNoStore(
      {
        ok: false,
        configured: false,
        error: 'Chưa kết nối Upstash Redis trong Vercel Storage.',
      },
      503,
    );
  }

  try {
    const payload = (await request.json()) as { content?: unknown; topic?: unknown };
    const rawContent = typeof payload?.content === 'string' ? payload.content : '';
    const content = normalizeContent(rawContent);

    if (content.length < MIN_QUESTION_LENGTH) {
      return jsonNoStore(
        {
          ok: false,
          error: `Vui lòng nhập ít nhất ${MIN_QUESTION_LENGTH} ký tự cho câu hỏi của bạn.`,
        },
        400,
      );
    }
    if (content.length > MAX_QUESTION_LENGTH) {
      return jsonNoStore(
        { ok: false, error: `Câu hỏi tối đa ${MAX_QUESTION_LENGTH} ký tự.` },
        400,
      );
    }

    const topic: TopicId = isValidTopic(payload?.topic) ? payload.topic : 'khac';

    const stored: StoredQuestion = {
      id: createQuestionId(),
      content,
      topic,
      createdAt: new Date().toISOString(),
    };

    const results = await runUpstashPipeline(creds, [
      ['LPUSH', QUESTIONS_LIST_KEY, JSON.stringify(stored)],
      ['LTRIM', QUESTIONS_LIST_KEY, 0, MAX_QUESTIONS_STORED - 1],
    ]);
    if (results.some((item) => item?.error)) {
      throw new Error('Failed to store question');
    }

    return jsonNoStore(
      { ok: true, configured: true, question: { ...stored, answered: false } },
      201,
    );
  } catch {
    return jsonNoStore({ ok: false, error: 'Không gửi được câu hỏi lúc này.' }, 500);
  }
}

export async function PATCH(request: Request): Promise<Response> {
  const creds = getUpstashCredentials();
  if (!creds) {
    return jsonNoStore(
      {
        ok: false,
        configured: false,
        error: 'Chưa kết nối Upstash Redis trong Vercel Storage.',
      },
      503,
    );
  }

  try {
    const payload = (await request.json()) as { id?: unknown; answered?: unknown };
    const id = typeof payload?.id === 'string' ? payload.id : '';
    if (!QUESTION_ID_REGEX.test(id) || typeof payload?.answered !== 'boolean') {
      return jsonNoStore({ ok: false, error: 'Dữ liệu cập nhật không hợp lệ.' }, 400);
    }

    const command = payload.answered ? 'SADD' : 'SREM';
    const [result] = await runUpstashPipeline(creds, [[command, ANSWERED_SET_KEY, id]]);
    if (result?.error) {
      throw new Error(result.error);
    }

    return jsonNoStore({ ok: true, configured: true, id, answered: payload.answered });
  } catch {
    return jsonNoStore({ ok: false, error: 'Không cập nhật được trạng thái câu hỏi.' }, 500);
  }
}

export async function DELETE(request: Request): Promise<Response> {
  const creds = getUpstashCredentials();
  if (!creds) {
    return jsonNoStore(
      {
        ok: false,
        configured: false,
        error: 'Chưa kết nối Upstash Redis trong Vercel Storage.',
      },
      503,
    );
  }

  try {
    const payload = (await request.json()) as { id?: unknown };
    const id = typeof payload?.id === 'string' ? payload.id : '';
    if (!QUESTION_ID_REGEX.test(id)) {
      return jsonNoStore({ ok: false, error: 'Mã câu hỏi không hợp lệ.' }, 400);
    }

    const [listItem] = await runUpstashPipeline(creds, [['LRANGE', QUESTIONS_LIST_KEY, 0, -1]]);
    if (listItem?.error) {
      throw new Error(listItem.error);
    }

    const matches: string[] = [];
    if (Array.isArray(listItem?.result)) {
      for (const rawEntry of listItem.result) {
        const raw = String(rawEntry);
        try {
          const parsed = JSON.parse(raw) as Partial<StoredQuestion>;
          if (parsed.id === id) {
            matches.push(raw);
          }
        } catch {
          // Skip malformed entries safely.
        }
      }
    }

    if (matches.length === 0) {
      return jsonNoStore(
        { ok: false, configured: true, error: 'Không tìm thấy câu hỏi để xóa.' },
        404,
      );
    }

    const commands: (string | number)[][] = [
      ...matches.map((raw) => ['LREM', QUESTIONS_LIST_KEY, 0, raw] as (string | number)[]),
      ['SREM', ANSWERED_SET_KEY, id],
    ];
    const results = await runUpstashPipeline(creds, commands);
    if (results.some((item) => item?.error)) {
      throw new Error('Failed to delete question');
    }

    return jsonNoStore({ ok: true, configured: true, id });
  } catch {
    return jsonNoStore({ ok: false, error: 'Không xóa được câu hỏi lúc này.' }, 500);
  }
}
