import { describe, expect, it } from 'vitest';
import {
  createEmptyVoteCounts,
  getVoteTotal,
  isValidVoteOption,
  VOTE_CATEGORIES,
} from '../voteSchema';

describe('voteSchema allowlist', () => {
  it('accepts all defined workshop interaction keys', () => {
    expect(isValidVoteOption('weather', 'sunny')).toBe(true);
    expect(isValidVoteOption('weather', 'storm')).toBe(true);
    expect(isValidVoteOption('stones', 'deadline')).toBe(true);
    expect(isValidVoteOption('dropped_stone', 'grades')).toBe(true);
    expect(isValidVoteOption('quiz', 'D')).toBe(true);
    expect(isValidVoteOption('reactions', 'r2')).toBe(true);
    expect(isValidVoteOption('blindbox', 'card_08')).toBe(true);
  });

  it('rejects unknown categories, unknown keys, and any DASS-21 key', () => {
    expect(isValidVoteOption('dass21', 'score')).toBe(false);
    expect(isValidVoteOption('dass-21', 'q1')).toBe(false);
    expect(isValidVoteOption('weather', 'tornado')).toBe(false);
    expect(isValidVoteOption('blindbox', 'card_99')).toBe(false);
    expect(isValidVoteOption('reactions', 'r9')).toBe(false);
  });

  it('initializes every category option to 0 and computes totals accurately', () => {
    const counts = createEmptyVoteCounts();
    expect(VOTE_CATEGORIES.map((c) => c.id)).toEqual([
      'weather',
      'stones',
      'dropped_stone',
      'quiz',
      'reactions',
      'blindbox',
    ]);
    expect(getVoteTotal(counts, 'weather')).toBe(0);
    counts.weather.rainy = 4;
    counts.weather.storm = 2;
    expect(getVoteTotal(counts, 'weather')).toBe(6);
  });
});
