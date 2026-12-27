import { useState } from 'react';
import { ChevronDown, ShieldCheck } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { MASK_CARDS, MINI_QUIZ, QUICK_REACTIONS } from '../data/workshopContent';
import { buildHashHref } from '../lib/hashRoute';

export function MasksPage() {
  const [activeId, setActiveId] = useState<'stress' | 'anxiety' | 'depression'>('stress');
  const [showQuiz, setShowQuiz] = useState(false);
  const [pickedQuiz, setPickedQuiz] = useState<string[]>([]);
  const [revealedQuiz, setRevealedQuiz] = useState(false);
  const [checkedReactions, setCheckedReactions] = useState<number[]>([]);

  const activeCard = MASK_CARDS.find((c) => c.id === activeId) ?? MASK_CARDS[0];

  function toggleQuiz(id: string) {
    setPickedQuiz((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }

  function toggleReaction(idx: number) {
    setCheckedReactions((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx],
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          3 Chiếc Mặt Nạ Áp Lực
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">Nghe có quen không?</h1>
        <p className="text-sm text-[#5c6469]">Chạm từng tab để xem POV đời thường.</p>
      </div>

      <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Phân biệt 3 nhóm biểu hiện">
        {MASK_CARDS.map((card) => {
          const active = card.id === activeId;
          return (
            <button
              key={card.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(card.id)}
              className={`min-h-11 rounded-2xl text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? 'bg-[#2f3437] text-white shadow-sm'
                  : 'bg-white/90 text-[#5c6469] border border-[#2f3437]/8 hover:bg-[#f2ece2]'
              }`}
            >
              {card.label}
            </button>
          );
        })}
      </div>

      <article key={activeCard.id} className="blindbox-reveal soft-card p-5 space-y-3">
        <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full ${activeCard.badgeColor}`}>
          POV · {activeCard.label}
        </span>
        <p className="text-base font-bold leading-snug text-[#2f3437]">{activeCard.povQuote}</p>
        <div className="space-y-2 pt-1 text-sm leading-relaxed text-[#5c6469]">
          <p>
            <strong className="text-[#2f3437]">Thường gặp:</strong> {activeCard.signs}
          </p>
          <p>
            <strong className="text-[#2f3437]">Ở trường:</strong> {activeCard.studyExample}
          </p>
        </div>
      </article>

      <div className="soft-card overflow-hidden">
        <button
          type="button"
          onClick={() => setShowQuiz((prev) => !prev)}
          aria-expanded={showQuiz}
          className="w-full px-5 py-3.5 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-sm font-bold text-[#2f3437]">Mini Quiz 30 giây &amp; Check nhanh</span>
          <ChevronDown
            className={`w-4.5 h-4.5 text-[#5c6469] transition-transform ${showQuiz ? 'rotate-180' : ''}`}
          />
        </button>

        {showQuiz && (
          <div className="px-5 pb-5 space-y-4 border-t border-[#2f3437]/6 pt-4">
            <p className="text-sm leading-relaxed text-[#2f3437]">{MINI_QUIZ.prompt}</p>
            <div className="grid grid-cols-2 gap-2">
              {MINI_QUIZ.options.map((opt) => {
                const picked = pickedQuiz.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleQuiz(opt.id)}
                    aria-pressed={picked}
                    className={`min-h-11 px-3 py-2 rounded-xl border text-xs font-semibold text-left transition-colors cursor-pointer ${
                      picked
                        ? 'bg-[#e6f0ec] border-[#6b9e8e] text-[#2f3437]'
                        : 'bg-white border-[#2f3437]/10 text-[#5c6469]'
                    }`}
                  >
                    <strong className="mr-1">{opt.id}.</strong>
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {!revealedQuiz ? (
              <button
                type="button"
                onClick={() => setRevealedQuiz(true)}
                className="w-full min-h-10 rounded-xl bg-[#fdf4df] border border-[#f4c97a] text-xs font-bold text-[#7c5811] cursor-pointer"
              >
                Xem gợi ý chốt kiến thức
              </button>
            ) : (
              <p className="text-xs leading-relaxed bg-[#e6f0ec] text-[#2f3437] rounded-xl p-3">
                <strong>Gợi ý (D):</strong> {MINI_QUIZ.takeaway}
              </p>
            )}

            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold text-[#5c6469]">Bạn từng gặp điều nào? (tự chọn)</p>
              {QUICK_REACTIONS.map((line, idx) => {
                const checked = checkedReactions.includes(idx);
                return (
                  <button
                    key={line}
                    type="button"
                    onClick={() => toggleReaction(idx)}
                    aria-pressed={checked}
                    className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs leading-relaxed transition-colors cursor-pointer ${
                      checked
                        ? 'bg-[#fdf4df] border-[#f4c97a] text-[#2f3437] font-medium'
                        : 'bg-white border-[#2f3437]/8 text-[#5c6469]'
                    }`}
                  >
                    {checked ? '💛 ' : '○ '}
                    {line}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <a
        href={buildHashHref('/dass-21')}
        className="soft-card p-3.5 flex items-center gap-3 hover:bg-[#e6f0ec]/60 transition-colors"
      >
        <span className="w-9 h-9 rounded-xl bg-[#e6f0ec] text-[#4f7f70] flex items-center justify-center shrink-0">
          <ShieldCheck className="w-4.5 h-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#2f3437]">Tự sàng lọc DASS-21 (Tùy chọn)</p>
          <p className="text-[11px] text-[#5c6469]">21 câu ẩn danh · kết quả riêng trên máy</p>
        </div>
        <span className="text-xs font-bold text-[#4f7f70]">Mở →</span>
      </a>

      <StepActions prevPath="/check-in" nextPath="/backpack" nextLabel="Tiếp: Balo áp lực →" />
    </div>
  );
}
