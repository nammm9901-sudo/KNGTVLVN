import {
  DEFAULT_BLIND_BOX_OPEN,
  parseBlindBoxOpenValue,
  type SettingsApiResponse,
  type UpdateSettingsResponse,
} from './settingsSchema';

const SETTINGS_ENDPOINT = '/api/settings';

export async function fetchSettings(signal?: AbortSignal): Promise<SettingsApiResponse> {
  try {
    const response = await fetch(SETTINGS_ENDPOINT, {
      method: 'GET',
      cache: 'no-store',
      signal,
    });
    const data = (await response.json()) as Partial<SettingsApiResponse>;
    return {
      configured: Boolean(data.configured),
      blindBoxOpen: parseBlindBoxOpenValue(data.blindBoxOpen),
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
      error: typeof data.error === 'string' ? data.error : undefined,
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    return {
      configured: false,
      blindBoxOpen: DEFAULT_BLIND_BOX_OPEN,
      error: 'Không kết nối được API trạng thái Blind Box (chỉ hoạt động khi đã deploy lên Vercel).',
    };
  }
}

export async function setBlindBoxOpen(blindBoxOpen: boolean): Promise<UpdateSettingsResponse> {
  try {
    const response = await fetch(SETTINGS_ENDPOINT, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ blindBoxOpen }),
    });
    const data = (await response.json()) as Partial<UpdateSettingsResponse>;
    return {
      ok: Boolean(data.ok),
      configured: typeof data.configured === 'boolean' ? data.configured : undefined,
      blindBoxOpen:
        typeof data.blindBoxOpen === 'boolean' ? data.blindBoxOpen : undefined,
      updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
      error: typeof data.error === 'string' ? data.error : undefined,
    };
  } catch {
    return {
      ok: false,
      configured: false,
      error: 'Không cập nhật được trạng thái Blind Box.',
    };
  }
}
