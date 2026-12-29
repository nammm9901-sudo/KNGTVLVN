import { describe, expect, it } from 'vitest';
import {
  getTopicLabel,
  isValidQuestionId,
  isValidQuestionTopic,
  MAX_QUESTION_LENGTH,
  normalizeQuestionContent,
  validateQuestionInput,
} from '../questionSchema';

describe('questionSchema validation', () => {
  it('normalizes line endings and trims whitespace', () => {
    expect(normalizeQuestionContent('  Làm sao\r\n\r\n\r\nbớt trì hoãn?  ')).toBe(
      'Làm sao\n\nbớt trì hoãn?',
    );
  });

  it('accepts valid anonymous questions with known or defaulted topic', () => {
    expect(
      validateQuestionInput({ content: '  Mình hay bị đứng hình trước giờ thi thì làm sao? ', topic: 'bien-phap' }),
    ).toEqual({
      ok: true,
      content: 'Mình hay bị đứng hình trước giờ thi thì làm sao?',
      topic: 'bien-phap',
    });

    expect(
      validateQuestionInput({ content: 'Học nhóm không đều phải xử lý sao ạ?' }),
    ).toEqual({
      ok: true,
      content: 'Học nhóm không đều phải xử lý sao ạ?',
      topic: 'khac',
    });
  });

  it('rejects empty, too-short, or over-length questions', () => {
    expect(validateQuestionInput({ content: '   ' }).ok).toBe(false);
    expect(validateQuestionInput({ content: 'hỏi' }).ok).toBe(false);
    expect(validateQuestionInput({ content: 'a'.repeat(MAX_QUESTION_LENGTH + 1) }).ok).toBe(false);
  });

  it('validates topic IDs and question IDs safely', () => {
    expect(isValidQuestionTopic('noi-tai')).toBe(true);
    expect(isValidQuestionTopic('dass21')).toBe(false);
    expect(getTopicLabel('xa-hoi')).toContain('peer pressure');
    expect(getTopicLabel('unknown')).toBe('Khác');

    expect(isValidQuestionId('q_123-abc')).toBe(true);
    expect(isValidQuestionId('')).toBe(false);
    expect(isValidQuestionId('bad id with space')).toBe(false);
    expect(isValidQuestionId('../hack')).toBe(false);
  });
});
