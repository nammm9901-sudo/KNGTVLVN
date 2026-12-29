import { afterEach, describe, expect, it, vi } from 'vitest';
import { DELETE } from '../../../api/questions';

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

describe('DELETE /api/questions', () => {
  it('returns 503 when Upstash Redis is not configured', async () => {
    setRedisEnv(undefined, undefined);
    const res = await DELETE(
      new Request('https://example.com/api/questions', {
        method: 'DELETE',
        body: JSON.stringify({ id: 'q_1' }),
      }),
    );
    expect(res.status).toBe(503);
    expect(await res.json()).toMatchObject({ ok: false, configured: false });
  });

  it('rejects invalid question IDs with 400', async () => {
    setRedisEnv('https://redis.example.com', 'secret');
    const res = await DELETE(
      new Request('https://example.com/api/questions', {
        method: 'DELETE',
        body: JSON.stringify({ id: '../invalid' }),
      }),
    );
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ ok: false });
  });

  it('returns 404 when the question ID does not exist', async () => {
    setRedisEnv('https://redis.example.com', 'secret');
    globalThis.fetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify([{ result: [JSON.stringify({ id: 'q_other', content: 'hi' })] }])),
    ) as typeof fetch;

    const res = await DELETE(
      new Request('https://example.com/api/questions', {
        method: 'DELETE',
        body: JSON.stringify({ id: 'q_missing' }),
      }),
    );
    expect(res.status).toBe(404);
    expect(await res.json()).toMatchObject({ ok: false, configured: true });
  });

  it('removes the matching Redis list entry and clears its answered flag', async () => {
    setRedisEnv('https://redis.example.com', 'secret');
    const targetEntry = JSON.stringify({
      id: 'q_123',
      content: 'hé lô',
      topic: 'khac',
      createdAt: '2026-12-30T02:41:17.000Z',
    });
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(JSON.stringify([{ result: [targetEntry] }])))
      .mockResolvedValueOnce(new Response(JSON.stringify([{ result: 1 }, { result: 1 }])));
    globalThis.fetch = fetchMock as typeof fetch;

    const res = await DELETE(
      new Request('https://example.com/api/questions', {
        method: 'DELETE',
        body: JSON.stringify({ id: 'q_123' }),
      }),
    );

    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, configured: true, id: 'q_123' });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const deleteCommands = JSON.parse(String(fetchMock.mock.calls[1]?.[1]?.body));
    expect(deleteCommands).toEqual([
      ['LREM', 'ap_luc_hoc_tap:questions:v1', 0, targetEntry],
      ['SREM', 'ap_luc_hoc_tap:questions_answered:v1', 'q_123'],
    ]);
  });
});
