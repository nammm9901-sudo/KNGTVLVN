import { useState, type FormEvent } from 'react';
import { CheckCircle2, HeartHandshake, Send } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { buildHashHref } from '../lib/hashRoute';
import {
  MAX_QUESTION_LENGTH,
  QUESTION_TOPICS,
  type QuestionTopicId,
  validateQuestionInput,
} from '../lib/questionSchema';
import { submitQuestion } from '../lib/questionsClient';

export function QuestionsPage() {
  const [topic, setTopic] = useState<QuestionTopicId>('khac');
  const [content, setContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const validated = validateQuestionInput({ content, topic });
    if (!validated.ok) {
      setError(validated.error);
      return;
    }

    setSubmitting(true);
    const result = await submitQuestion({
      content: validated.content,
      topic: validated.topic,
    });
    setSubmitting(false);

    if (!result.ok) {
      setError(result.error ?? 'Không gửi được câu hỏi. Vui lòng thử lại.');
      return;
    }

    setContent('');
    setSubmitted(true);
  }

  return (
    <div className="section-enter space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Hỏi Đáp Ẩn Danh
        </p>
        <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
          Gửi câu hỏi cho nhóm thuyết trình
        </h1>
        <p className="text-sm text-[#5c6469]">
          Câu hỏi sẽ gửi thẳng về trang thống kê của nhóm để giải đáp trong phần Q&amp;A.
        </p>
      </div>

      {submitted ? (
        <section className="blindbox-reveal soft-card p-6 text-center space-y-3 border-2 border-[#6b9e8e]/35">
          <div className="w-12 h-12 rounded-full bg-[#e6f0ec] text-[#4f7f70] mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-extrabold text-[#2f3437]">Đã gửi câu hỏi thành công</h2>
          <p className="text-xs leading-relaxed text-[#5c6469]">
            Cảm ơn bạn đã chia sẻ! Nhóm thuyết trình sẽ theo dõi và giải đáp lần lượt trên buổi
            talkshow.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setError(null);
            }}
            className="w-full min-h-11 px-5 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold hover:bg-[#4f7f70] transition-colors cursor-pointer"
          >
            Gửi thêm câu hỏi khác
          </button>
        </section>
      ) : (
        <form onSubmit={(e) => void handleSubmit(e)} className="soft-card p-5 space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#2f3437]">Chủ đề (không bắt buộc)</p>
            <div className="flex flex-wrap gap-1.5">
              {QUESTION_TOPICS.map((item) => {
                const active = topic === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTopic(item.id)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#6b9e8e] border-[#6b9e8e] text-white'
                        : 'bg-[#faf7f2] border-[#2f3437]/10 text-[#5c6469] hover:bg-[#e6f0ec]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor="question-input" className="text-xs font-bold text-[#2f3437]">
                Câu hỏi / thắc mắc của bạn
              </label>
              <span className="text-[11px] text-[#5c6469] tabular-nums">
                {content.length}/{MAX_QUESTION_LENGTH}
              </span>
            </div>
            <textarea
              id="question-input"
              value={content}
              maxLength={MAX_QUESTION_LENGTH}
              rows={5}
              onChange={(e) => {
                setContent(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Ví dụ: Khi deadline dồn nhiều môn cùng lúc mà đầu cứ đứng hình, nên bắt đầu từ đâu?"
              className="w-full p-3.5 rounded-2xl bg-white border border-[#2f3437]/15 text-sm leading-relaxed text-[#2f3437] placeholder:text-[#8c9296] resize-y"
            />
            <p className="text-[11px] leading-relaxed text-[#5c6469]">
              Hoàn toàn ẩn danh — vui lòng không ghi họ tên, MSSV hay thông tin cá nhân nhạy cảm.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-xl bg-[#fbeae7] border border-[#d97766]/60 px-3.5 py-2.5 text-xs text-[#8c2d23]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary-sage w-full min-h-12 px-5 rounded-2xl text-white text-sm font-bold inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            {submitting ? 'Đang gửi...' : 'Gửi câu hỏi ẩn danh'}
          </button>
        </form>
      )}

      <div className="rounded-2xl bg-[#fdf4df]/75 border border-[#f4c97a]/80 p-4 flex items-start gap-3 text-xs leading-relaxed text-[#7c5811]">
        <HeartHandshake className="w-4 h-4 shrink-0 mt-0.5 text-[#9b6e19]" />
        <div className="space-y-1">
          <p>
            Nếu bạn đang quá tải, mất ngủ kéo dài trên 2 tuần hoặc cần người hỗ trợ khẩn cấp, hãy
            xem ngay các kênh trợ giúp trực tiếp.
          </p>
          <a
            href={buildHashHref('/handbook', 'support')}
            className="inline-block font-bold text-[#7c5811] underline underline-offset-2"
          >
            Mở kênh hỗ trợ →
          </a>
        </div>
      </div>

      <StepActions prevPath="/check-in" nextPath="/blindbox" nextLabel="Tiếp: Mở Blind Box →" />
    </div>
  );
}
