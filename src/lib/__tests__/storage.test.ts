import { describe, expect, it } from 'vitest';
import {
  clearJourneyState,
  DEFAULT_JOURNEY_STATE,
  loadJourneyState,
  saveJourneyState,
  STORAGE_KEY,
  type StorageLike,
} from '../storage';

function makeMemoryStorage(): StorageLike & { store: Map<string, string> } {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    removeItem: (k) => {
      store.delete(k);
    },
  };
}

describe('journey storage', () => {
  it('saves, loads, and clears non-sensitive journey state only', () => {
    const mem = makeMemoryStorage();
    const state = {
      ...DEFAULT_JOURNEY_STATE,
      weather: 'rainy' as const,
      openedCardIds: [7],
      openedBoxNumber: 4,
    };
    saveJourneyState(state, mem);
    expect(loadJourneyState(mem)).toEqual(state);

    // Legacy removed fields in localStorage are ignored safely.
    mem.store.set(
      STORAGE_KEY,
      JSON.stringify({
        ...state,
        selectedStones: ['grades', 'deadline'],
        droppedStone: 'deadline',
        promiseText: 'ngủ sớm hơn 30 phút',
      }),
    );
    expect(loadJourneyState(mem)).toEqual(state);

    // Legacy multi-card entries clamp to a single opened blind box card.
    mem.store.set(STORAGE_KEY, JSON.stringify({ ...state, openedCardIds: [2, 5] }));
    expect(loadJourneyState(mem).openedCardIds).toEqual([2]);

    // Box numbers 1..10 are accepted; out-of-range values degrade cleanly to null.
    mem.store.set(STORAGE_KEY, JSON.stringify({ ...state, openedBoxNumber: 10 }));
    expect(loadJourneyState(mem).openedBoxNumber).toBe(10);

    mem.store.set(STORAGE_KEY, JSON.stringify({ ...state, openedBoxNumber: 11 }));
    expect(loadJourneyState(mem).openedBoxNumber).toBeNull();

    mem.store.set(STORAGE_KEY, JSON.stringify({ ...state, openedBoxNumber: 99 }));
    expect(loadJourneyState(mem).openedBoxNumber).toBeNull();

    const raw = mem.store.get(STORAGE_KEY) ?? '';
    expect(raw).not.toMatch(/dass/i);

    clearJourneyState(mem);
    expect(loadJourneyState(mem)).toEqual(DEFAULT_JOURNEY_STATE);
  });

  it('degrades gracefully when storage throws or returns corrupted JSON', () => {
    const broken: StorageLike = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('quota');
      },
      removeItem: () => {
        throw new Error('blocked');
      },
    };
    expect(loadJourneyState(broken)).toEqual(DEFAULT_JOURNEY_STATE);
    expect(() => saveJourneyState(DEFAULT_JOURNEY_STATE, broken)).not.toThrow();
    expect(() => clearJourneyState(broken)).not.toThrow();

    const corrupt = makeMemoryStorage();
    corrupt.store.set(STORAGE_KEY, '{not-json');
    expect(loadJourneyState(corrupt)).toEqual(DEFAULT_JOURNEY_STATE);
  });
});
