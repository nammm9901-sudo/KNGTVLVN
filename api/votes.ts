const HASH_KEY = 'study_and_mind:votes:v1';
const MAX_CHANGES_PER_REQUEST = 10;

// Strict server-side allowlist mirrors src/lib/voteSchema.ts.
const ALLOWLIST: Record<string, string[]> = {
  weather: ['sunny', 'cloudy', 'rainy', 'storm'],
  blindbox: [
    'card_01',
    'card_02',
    'card_03',
    'card_04',
    'card_05',
    'card_06',
    'card_07',
    'card_08',
    'card_09',
    'card_10',
  ],
};

// Clamp counter updates atomically at >= 0 so rapid toggles never produce negative totals.
const CLAMP_INC_LUA = `
local current = tonumber(redis.call('HGET', KEYS[1], ARGV[1])) or 0
local nextVal = current + tonumber(ARGV[2])
if nextVal < 0 then nextVal = 0 end
redis.call('HSET', KEYS[1], ARGV[1], nextVal)
return nextVal
`;

interface UpstashCredentials {
  url: string;
  token: string;
}

interface IncomingChange {
  category?: unknown;
  option?: unknown;
  delta?: unknown;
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

function buildEmptyCounts(): Record<string, Record<string, number>> {
  const out: Record<string, Record<string, number>> = {};
  for (const [category, options] of Object.entries(ALLOWLIST)) {
    out[category] = {};
    for (const option of options) {
      out[category][option] = 0;
    }
  }
  return out;
}

function isAllowed(category: string, option: string): boolean {
  const allowedOptions = ALLOWLIST[category];
  return Array.isArray(allowedOptions) && allowedOptions.includes(option);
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
    const [pipelineItem] = await runUpstashPipeline(creds, [['HGETALL', HASH_KEY]]);
    if (pipelineItem?.error) {
      throw new Error(pipelineItem.error);
    }

    const counts = buildEmptyCounts();
    const raw = pipelineItem?.result;
    if (Array.isArray(raw)) {
      for (let i = 0; i < raw.length - 1; i += 2) {
        const field = String(raw[i]);
        const value = Number(raw[i + 1]);
        const [category, option] = field.split(':');
        if (category && option && isAllowed(category, option) && Number.isFinite(value)) {
          counts[category][option] = Math.max(0, Math.floor(value));
        }
      }
    }

    return jsonNoStore({
      configured: true,
      updatedAt: new Date().toISOString(),
      counts,
    });
  } catch {
    return jsonNoStore(
      {
        configured: true,
        error: 'Không đọc được dữ liệu bình chọn từ Upstash Redis.',
      },
      502,
    );
  }
}

export async function POST(request: Request): Promise<Response> {
  const creds = getUpstashCredentials();
  if (!creds) {
    return jsonNoStore({ configured: false }, 503);
  }

  try {
    const payload = (await request.json()) as { changes?: unknown };
    if (!Array.isArray(payload?.changes) || payload.changes.length === 0) {
      return jsonNoStore({ ok: false, error: 'Thiếu danh sách bình chọn.' }, 400);
    }
    if (payload.changes.length > MAX_CHANGES_PER_REQUEST) {
      return jsonNoStore({ ok: false, error: 'Quá số lượng cập nhật cho phép.' }, 400);
    }

    const commands: (string | number)[][] = [];
    for (const rawItem of payload.changes as IncomingChange[]) {
      const category = typeof rawItem?.category === 'string' ? rawItem.category : '';
      const option = typeof rawItem?.option === 'string' ? rawItem.option : '';
      const delta = rawItem?.delta === 1 ? 1 : rawItem?.delta === -1 ? -1 : 0;

      if (!isAllowed(category, option) || delta === 0) {
        return jsonNoStore({ ok: false, error: 'Dữ liệu bình chọn không hợp lệ.' }, 400);
      }

      commands.push(['EVAL', CLAMP_INC_LUA, 1, HASH_KEY, `${category}:${option}`, delta]);
    }

    await runUpstashPipeline(creds, commands);
    return jsonNoStore({ ok: true });
  } catch {
    return jsonNoStore({ ok: false, error: 'Không xử lý được yêu cầu.' }, 400);
  }
}

export async function DELETE(): Promise<Response> {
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
    const [result] = await runUpstashPipeline(creds, [['DEL', HASH_KEY]]);
    if (result?.error) {
      throw new Error(result.error);
    }

    return jsonNoStore({
      ok: true,
      configured: true,
      updatedAt: new Date().toISOString(),
      counts: buildEmptyCounts(),
    });
  } catch {
    return jsonNoStore(
      {
        ok: false,
        configured: true,
        error: 'Không dọn được dữ liệu bình chọn trên Upstash Redis.',
      },
      502,
    );
  }
}
