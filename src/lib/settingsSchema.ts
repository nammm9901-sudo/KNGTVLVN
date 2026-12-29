export const DEFAULT_BLIND_BOX_OPEN = false;

export interface SettingsApiResponse {
  configured: boolean;
  blindBoxOpen: boolean;
  updatedAt?: string;
  error?: string;
}

export interface UpdateSettingsResponse {
  ok: boolean;
  configured?: boolean;
  blindBoxOpen?: boolean;
  updatedAt?: string;
  error?: string;
}

export function parseBlindBoxOpenValue(raw: unknown): boolean {
  if (raw === true || raw === '1') return true;
  return false;
}

export function validateBlindBoxTogglePayload(
  payload: unknown,
): { ok: true; blindBoxOpen: boolean } | { ok: false; error: string } {
  if (typeof payload !== 'object' || payload === null) {
    return { ok: false, error: 'Dữ liệu cập nhật không hợp lệ.' };
  }
  const value = (payload as { blindBoxOpen?: unknown }).blindBoxOpen;
  if (typeof value !== 'boolean') {
    return { ok: false, error: 'Trạng thái Blind Box không hợp lệ.' };
  }
  return { ok: true, blindBoxOpen: value };
}
