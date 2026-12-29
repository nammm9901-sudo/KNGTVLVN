import { describe, expect, it } from 'vitest';
import { BLIND_BOX_CARDS } from '../../data/workshopContent';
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
    expect(isValidVoteOption('blindbox', 'card_08')).toBe(true);
    expect(isValidVoteOption('blindbox', 'card_09')).toBe(true);
    expect(isValidVoteOption('blindbox', 'card_10')).toBe(true);
  });

  it('keeps 10 blindbox cards aligned with the theory doc', () => {
    expect(BLIND_BOX_CARDS.map((card) => card.code)).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
      '07',
      '08',
      '09',
      '10',
    ]);
    const blindboxCat = VOTE_CATEGORIES.find((cat) => cat.id === 'blindbox');
    expect(blindboxCat?.options).toHaveLength(10);
    expect(blindboxCat?.description).toContain('10');
  });

  it('rejects unknown categories, removed quiz/reactions, and any DASS-21 key', () => {
    expect(isValidVoteOption('dass21', 'score')).toBe(false);
    expect(isValidVoteOption('dass-21', 'q1')).toBe(false);
    expect(isValidVoteOption('quiz', 'D')).toBe(false);
    expect(isValidVoteOption('reactions', 'r0')).toBe(false);
    expect(isValidVoteOption('weather', 'tornado')).toBe(false);
    expect(isValidVoteOption('blindbox', 'card_11')).toBe(false);
    expect(isValidVoteOption('blindbox', 'card_99')).toBe(false);
  });

  it('initializes every category option to 0 and computes totals accurately', () => {
    const counts = createEmptyVoteCounts();
    expect(VOTE_CATEGORIES.map((c) => c.id)).toEqual([
      'weather',
      'stones',
      'dropped_stone',
      'blindbox',
    ]);
    expect(getVoteTotal(counts, 'weather')).toBe(0);
    counts.weather.rainy = 4;
    counts.weather.storm = 2;
    expect(getVoteTotal(counts, 'weather')).toBe(6);
  });
});
