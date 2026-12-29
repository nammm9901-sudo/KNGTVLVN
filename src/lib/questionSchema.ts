export const QUESTION_TOPICS = [
  { id: 'noi-tai', label: 'Nội tại (cầu toàn, trì hoãn)' },
  { id: 'ngoai-tai', label: 'Ngoại tại (deadline, gia đình, tài chính)' },
  { id: 'xa-hoi', label: 'Môi trường & xã hội (peer pressure, FOMO)' },
  { id: 'bien-phap', label: 'Biện pháp đối đầu' },
  { id: 'khac', label: 'Khác' },
] as const;

export type QuestionTopicId = (typeof QUESTION_TOPICS)[number]['id'];

export const MIN_QUESTION_LENGTH = 5;
export const MAX_QUESTION_LENGTH = 500;

export interface AudienceQuestion {
  id: string;
  content: string;
  topic: QuestionTopicId;
  createdAt: string;
  answered: boolean;
}

export interface QuestionsApiResponse {
  configured: boolean;
  updatedAt?: string;
  questions?: AudienceQuestion[];
  error?: string;
}

export interface SubmitQuestionResponse {
  ok: boolean;
  configured?: boolean;
  question?: AudienceQuestion;
  error?: string;
}

export interface ToggleAnsweredResponse {
  ok: boolean;
  configured?: boolean;
  id?: string;
  answered?: boolean;
  error?: string;
}

export interface DeleteQuestionResponse {
  ok: boolean;
  configured?: boolean;
  id?: string;
  error?: string;
}

const TOPIC_ID_SET = new Set<string>(QUESTION_TOPICS.map((item) => item.id));
const TOPIC_LABEL_MAP: Record<string, string> = Object.fromEntries(
  QUESTION_TOPICS.map((item) => [item.id, item.label]),
);
const QUESTION_ID_REGEX = /^[a-zA-Z0-9_-]{1,64}$/;

export function normalizeQuestionContent(raw: string): string {
  return raw
    .replace(/\r\n?/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function isValidQuestionTopic(value: unknown): value is QuestionTopicId {
  return typeof value === 'string' && TOPIC_ID_SET.has(value);
}

export function isValidQuestionId(value: unknown): value is string {
  return typeof value === 'string' && QUESTION_ID_REGEX.test(value);
}

export function getTopicLabel(topic: string): string {
  return TOPIC_LABEL_MAP[topic] ?? 'Khác';
}

export function validateQuestionInput(input: {
  content?: unknown;
  topic?: unknown;
}):
  | { ok: true; content: string; topic: QuestionTopicId }
  | { ok: false; error: string } {
  const rawContent = typeof input.content === 'string' ? input.content : '';
  const content = normalizeQuestionContent(rawContent);

  if (content.length < MIN_QUESTION_LENGTH) {
    return {
      ok: false,
      error: `Vui lòng nhập ít nhất ${MIN_QUESTION_LENGTH} ký tự cho câu hỏi của bạn.`,
    };
  }
  if (content.length > MAX_QUESTION_LENGTH) {
    return {
      ok: false,
      error: `Câu hỏi tối đa ${MAX_QUESTION_LENGTH} ký tự.`,
    };
  }

  const topic: QuestionTopicId = isValidQuestionTopic(input.topic) ? input.topic : 'khac';
  return { ok: true, content, topic };
}
