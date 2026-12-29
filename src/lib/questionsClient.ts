import type {
  DeleteQuestionResponse,
  QuestionsApiResponse,
  QuestionTopicId,
  SubmitQuestionResponse,
  ToggleAnsweredResponse,
} from './questionSchema';

const QUESTIONS_ENDPOINT = '/api/questions';

export async function fetchQuestions(): Promise<QuestionsApiResponse> {
  try {
    const response = await fetch(QUESTIONS_ENDPOINT, {
      method: 'GET',
      cache: 'no-store',
    });
    return (await response.json()) as QuestionsApiResponse;
  } catch {
    return {
      configured: false,
      error: 'Không kết nối được API câu hỏi (chỉ hoạt động khi đã deploy lên Vercel).',
    };
  }
}

export async function submitQuestion(payload: {
  content: string;
  topic: QuestionTopicId;
}): Promise<SubmitQuestionResponse> {
  try {
    const response = await fetch(QUESTIONS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return (await response.json()) as SubmitQuestionResponse;
  } catch {
    return {
      ok: false,
      configured: false,
      error: 'Chưa gửi được câu hỏi — hãy kiểm tra kết nối mạng hoặc thử lại khi web đã deploy trên Vercel.',
    };
  }
}

export async function setQuestionAnswered(
  id: string,
  answered: boolean,
): Promise<ToggleAnsweredResponse> {
  try {
    const response = await fetch(QUESTIONS_ENDPOINT, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, answered }),
    });
    return (await response.json()) as ToggleAnsweredResponse;
  } catch {
    return {
      ok: false,
      configured: false,
      error: 'Không cập nhật được trạng thái câu hỏi.',
    };
  }
}

export async function deleteQuestion(id: string): Promise<DeleteQuestionResponse> {
  try {
    const response = await fetch(QUESTIONS_ENDPOINT, {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await response.json()) as DeleteQuestionResponse;
  } catch {
    return {
      ok: false,
      configured: false,
      error: 'Không xóa được câu hỏi.',
    };
  }
}
