const BLIND_BOX_OPEN_KEY = 'ap_luc_hoc_tap:blindbox_open:v1';

interface UpstashCredentials {
  url: string;
  token: string;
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
        blindBoxOpen: false,
        error: 'Chưa kết nối Upstash Redis trong Vercel Storage.',
      },
      503,
    );
  }

  try {
    const [item] = await runUpstashPipeline(creds, [['GET', BLIND_BOX_OPEN_KEY]]);
    if (item?.error) {
      throw new Error(item.error);
    }

    return jsonNoStore({
      configured: true,
      blindBoxOpen: item?.result === '1',
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return jsonNoStore(
      {
        configured: true,
        blindBoxOpen: false,
        error: 'Không đọc được trạng thái Blind Box từ Upstash Redis.',
      },
      502,
    );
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
    const payload = (await request.json()) as { blindBoxOpen?: unknown };
    if (typeof payload?.blindBoxOpen !== 'boolean') {
      return jsonNoStore({ ok: false, error: 'Trạng thái Blind Box không hợp lệ.' }, 400);
    }

    const storedValue = payload.blindBoxOpen ? '1' : '0';
    const [item] = await runUpstashPipeline(creds, [['SET', BLIND_BOX_OPEN_KEY, storedValue]]);
    if (item?.error) {
      throw new Error(item.error);
    }

    return jsonNoStore({
      ok: true,
      configured: true,
      blindBoxOpen: payload.blindBoxOpen,
      updatedAt: new Date().toISOString(),
    });
  } catch {
    return jsonNoStore({ ok: false, error: 'Không cập nhật được trạng thái Blind Box.' }, 500);
  }
}
