import { afterEach, describe, expect, it, vi } from 'vitest';
import { DELETE } from '../../../api/votes';

const ENV_HOLDER = globalThis as { process?: { env?: Record<string, string | undefined> } };
const ORIGINAL_FETCH = globalThis.fetch;
const ORIGINAL_URL = ENV_HOLDER.process?.env?.UPSTASH_REDIS_REST_URL;
const ORIGINAL_TOKEN = ENV_HOLDER.process?.env?.UPSTASH_REDIS_REST_TOKEN;

function setRedisEnv(url?: string, token?: string) {
  ENV_HOLDER.process = ENV_HOLDER.process ?? {};
  ENV_HOLDER.process.env = ENV_HOLDER.process.env ?? {};
  if (url === undefined) {
    delete ENV_HOLDER.process.env.UPSTASH_REDIS_REST_URL;
  } else {
    ENV_HOLDER.process.env.UPSTASH_REDIS_REST_URL = url;
  }
  if (token === undefined) {
    delete ENV_HOLDER.process.env.UPSTASH_REDIS_REST_TOKEN;
  } else {
    ENV_HOLDER.process.env.UPSTASH_REDIS_REST_TOKEN = token;
  }
}

afterEach(() => {
  globalThis.fetch = ORIGINAL_FETCH;
  setRedisEnv(ORIGINAL_URL, ORIGINAL_TOKEN);
  vi.restoreAllMocks();
});

describe('DELETE /api/votes', () => {
  it('returns 503 when Upstash Redis is not configured', async () => {
    setRedisEnv(undefined, undefined);
    const res = await DELETE();
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ ok: false, configured: false });
  });

  it('clears only the votes hash key and returns zeroed counts', async () => {
    setRedisEnv('https://redis.example.com', 'secret');
    const fetchMock = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify([{ result: 1 }])));
    globalThis.fetch = fetchMock as typeof fetch;

    const res = await DELETE();
    expect(res.status).toBe(200);
    const body = (await res.json()) as {
      ok: boolean;
      configured: boolean;
      counts: Record<string, Record<string, number>>;
      updatedAt: string;
    };

    expect(body.ok).toBe(true);
    expect(body.configured).toBe(true);
    expect(Object.keys(body.counts)).toEqual(['weather', 'blindbox']);
    expect(body.counts.weather.sunny).toBe(0);
    expect(body.counts.blindbox.card_01).toBe(0);
    expect(typeof body.updatedAt).toBe('string');

    const commands = JSON.parse(String(fetchMock.mock.calls[0]?.[1]?.body));
    expect(commands).toEqual([['DEL', 'study_and_mind:votes:v1']]);
  });

  it('returns 502 when Redis reports an error', async () => {
    setRedisEnv('https://redis.example.com', 'secret');
    globalThis.fetch = vi
      .fn()
      .mockResolvedValue(new Response(JSON.stringify([{ error: 'ERR failed' }]))) as typeof fetch;

    const res = await DELETE();
    expect(res.status).toBe(502);
    expect(await res.json()).toMatchObject({ ok: false, configured: true });
  });
});
