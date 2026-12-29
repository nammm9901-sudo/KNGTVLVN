import type { ResetVotesResponse, VoteChange, VotesApiResponse } from './voteSchema';

const VOTES_ENDPOINT = '/api/votes';

export async function fetchVoteStats(): Promise<VotesApiResponse> {
  try {
    const response = await fetch(VOTES_ENDPOINT, {
      method: 'GET',
      cache: 'no-store',
    });
    const data = (await response.json()) as VotesApiResponse;
    return data;
  } catch {
    return {
      configured: false,
      error: 'Không kết nối được API thống kê (chỉ hoạt động khi đã deploy lên Vercel).',
    };
  }
}

export function sendVoteChanges(changes: VoteChange[]): void {
  if (changes.length === 0) return;
  try {
    void fetch(VOTES_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ changes }),
      keepalive: true,
    }).catch(() => {
      // Voting telemetry must never interrupt the user journey.
    });
  } catch {
    // Ignore network errors silently so UX stays smooth offline or on Vite dev.
  }
}

export async function resetVoteStats(): Promise<ResetVotesResponse> {
  try {
    const response = await fetch(VOTES_ENDPOINT, {
      method: 'DELETE',
      cache: 'no-store',
    });
    return (await response.json()) as ResetVotesResponse;
  } catch {
    return {
      ok: false,
      configured: false,
      error: 'Không dọn được dữ liệu bình chọn.',
    };
  }
}
