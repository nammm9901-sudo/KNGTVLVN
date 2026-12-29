import { describe, expect, it } from 'vitest';
import {
  DEFAULT_BLIND_BOX_OPEN,
  parseBlindBoxOpenValue,
  validateBlindBoxTogglePayload,
} from '../settingsSchema';

describe('settingsSchema', () => {
  it('defaults blind box state to closed', () => {
    expect(DEFAULT_BLIND_BOX_OPEN).toBe(false);
    expect(parseBlindBoxOpenValue(null)).toBe(false);
    expect(parseBlindBoxOpenValue(undefined)).toBe(false);
    expect(parseBlindBoxOpenValue('0')).toBe(false);
    expect(parseBlindBoxOpenValue('false')).toBe(false);
    expect(parseBlindBoxOpenValue('')).toBe(false);
  });

  it('parses truthy stored flag values cleanly', () => {
    expect(parseBlindBoxOpenValue('1')).toBe(true);
    expect(parseBlindBoxOpenValue(true)).toBe(true);
    expect(parseBlindBoxOpenValue(false)).toBe(false);
  });

  it('validates toggle request payloads strictly as booleans', () => {
    expect(validateBlindBoxTogglePayload({ blindBoxOpen: true })).toEqual({
      ok: true,
      blindBoxOpen: true,
    });
    expect(validateBlindBoxTogglePayload({ blindBoxOpen: false })).toEqual({
      ok: true,
      blindBoxOpen: false,
    });
    expect(validateBlindBoxTogglePayload({ blindBoxOpen: 'true' }).ok).toBe(false);
    expect(validateBlindBoxTogglePayload({ blindBoxOpen: 1 }).ok).toBe(false);
    expect(validateBlindBoxTogglePayload({}).ok).toBe(false);
    expect(validateBlindBoxTogglePayload(null).ok).toBe(false);
  });
});
