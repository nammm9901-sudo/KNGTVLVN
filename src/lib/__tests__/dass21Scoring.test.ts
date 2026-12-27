import { describe, expect, it } from 'vitest';
import { DASS21_ITEMS, type Dass21Subscale, type Dass21Value } from '../../data/dass21';
import {
  calculateDass21,
  classifySubscale,
  findMissingItemIds,
  shouldShowUrgentSupport,
} from '../dass21Scoring';

function makeAnswers(
  valueBySubscale: Record<Dass21Subscale, Dass21Value>,
): Record<number, Dass21Value> {
  const answers: Record<number, Dass21Value> = {};
  for (const item of DASS21_ITEMS) {
    answers[item.id] = valueBySubscale[item.subscale];
  }
  return answers;
}

describe('DASS-21 item mapping', () => {
  it('contains 21 unique items with 7 items per subscale matching Lovibond & Lovibond (1995)', () => {
    expect(DASS21_ITEMS).toHaveLength(21);
    const bySubscale = (sub: Dass21Subscale) =>
      DASS21_ITEMS.filter((i) => i.subscale === sub)
        .map((i) => i.id)
        .sort((a, b) => a - b);

    expect(bySubscale('S')).toEqual([1, 6, 8, 11, 12, 14, 18]);
    expect(bySubscale('A')).toEqual([2, 4, 7, 9, 15, 19, 20]);
    expect(bySubscale('D')).toEqual([3, 5, 10, 13, 16, 17, 21]);
  });
});

describe('classifySubscale boundaries (x2 scores)', () => {
  it('classifies Depression (D) exact cut-offs', () => {
    expect(classifySubscale('D', 0).level).toBe('normal');
    expect(classifySubscale('D', 9).level).toBe('normal');
    expect(classifySubscale('D', 10).level).toBe('mild');
    expect(classifySubscale('D', 13).level).toBe('mild');
    expect(classifySubscale('D', 14).level).toBe('moderate');
    expect(classifySubscale('D', 20).level).toBe('moderate');
    expect(classifySubscale('D', 21).level).toBe('severe');
    expect(classifySubscale('D', 27).level).toBe('severe');
    expect(classifySubscale('D', 28).level).toBe('extremely_severe');
    expect(classifySubscale('D', 42).level).toBe('extremely_severe');
  });

  it('classifies Anxiety (A) exact cut-offs', () => {
    expect(classifySubscale('A', 0).level).toBe('normal');
    expect(classifySubscale('A', 7).level).toBe('normal');
    expect(classifySubscale('A', 8).level).toBe('mild');
    expect(classifySubscale('A', 9).level).toBe('mild');
    expect(classifySubscale('A', 10).level).toBe('moderate');
    expect(classifySubscale('A', 14).level).toBe('moderate');
    expect(classifySubscale('A', 15).level).toBe('severe');
    expect(classifySubscale('A', 19).level).toBe('severe');
    expect(classifySubscale('A', 20).level).toBe('extremely_severe');
    expect(classifySubscale('A', 42).level).toBe('extremely_severe');
  });

  it('classifies Stress (S) exact cut-offs', () => {
    expect(classifySubscale('S', 0).level).toBe('normal');
    expect(classifySubscale('S', 14).level).toBe('normal');
    expect(classifySubscale('S', 15).level).toBe('mild');
    expect(classifySubscale('S', 18).level).toBe('mild');
    expect(classifySubscale('S', 19).level).toBe('moderate');
    expect(classifySubscale('S', 25).level).toBe('moderate');
    expect(classifySubscale('S', 26).level).toBe('severe');
    expect(classifySubscale('S', 33).level).toBe('severe');
    expect(classifySubscale('S', 34).level).toBe('extremely_severe');
    expect(classifySubscale('S', 42).level).toBe('extremely_severe');
  });
});

describe('calculateDass21 & safety triggers', () => {
  it('detects missing items cleanly', () => {
    const partial = makeAnswers({ S: 0, A: 0, D: 0 });
    delete partial[5];
    delete partial[19];
    expect(findMissingItemIds(partial)).toEqual([5, 19]);
    expect(() => calculateDass21(partial)).toThrow(/2 câu/);
  });

  it('multiplies each raw subscale score by 2', () => {
    const answers = makeAnswers({ S: 1, A: 2, D: 3 });
    const result = calculateDass21(answers);

    expect(result.S.rawScore).toBe(7);
    expect(result.S.score).toBe(14);
    expect(result.S.band.level).toBe('normal');

    expect(result.A.rawScore).toBe(14);
    expect(result.A.score).toBe(28);
    expect(result.A.band.level).toBe('extremely_severe');

    expect(result.D.rawScore).toBe(21);
    expect(result.D.score).toBe(42);
    expect(result.D.band.level).toBe('extremely_severe');
  });

  it('triggers urgent support banner if any subscale is severe or extremely severe', () => {
    const calm = calculateDass21(makeAnswers({ S: 1, A: 0, D: 0 }));
    expect(shouldShowUrgentSupport(calm)).toBe(false);

    const moderateAnswers = makeAnswers({ S: 1, A: 0, D: 1 }); // S=14 (normal), A=0 (normal), D=14 (moderate)
    expect(shouldShowUrgentSupport(calculateDass21(moderateAnswers))).toBe(false);

    const severeAnxiety = makeAnswers({ S: 0, A: 1, D: 0 });
    severeAnxiety[2] = 2; // raw A = 8 -> x2 = 16 (severe)
    expect(shouldShowUrgentSupport(calculateDass21(severeAnxiety))).toBe(true);
  });
});
