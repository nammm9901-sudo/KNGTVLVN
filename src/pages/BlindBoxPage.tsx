import { Download, Lock, Sparkles } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { BLIND_BOX_CARDS, type BlindBoxCard } from '../data/workshopContent';
import { exportBlindBoxCardPng } from '../lib/cardExport';

interface BlindBoxPageProps {
  openedCardIds: number[];
  onOpenCard: (id: number) => void;
}

export function BlindBoxPage({ openedCardIds, onOpenCard }: BlindBoxPageProps) {
  const openedId = openedCardIds[0] ?? null;
  const hasOpened = openedId !== null;
  const activeCard: BlindBoxCard | null =
    BLIND_BOX_CARDS.find((card) => card.id === openedId) ?? null;

  function openById(id: number) {
    if (hasOpened) return;
    onOpenCard(id);
  }

  function handleRandomOpen() {
    if (hasOpened) return;
    const pick = BLIND_BOX_CARDS[Math.floor(Math.random() * BLIND_BOX_CARDS.length)];
    onOpenCard(pick.id);
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Blind Box Thông Điệp
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">
          {hasOpened ? 'Thông điệp dành riêng cho bạn' : 'Chọn 1 túi mù dành cho bạn'}
        </h1>
        <p className="text-sm text-[#5c6469]">
          {hasOpened
            ? 'Mỗi bạn chỉ được mở 1 túi mù thôi nhé.'
            : 'Bạn chỉ được mở duy nhất 1 hộp — hãy chọn theo trực giác.'}
        </p>
      </div>

      {!hasOpened && (
        <button
          type="button"
          onClick={handleRandomOpen}
          className="w-full min-h-12 px-5 rounded-2xl bg-[#f4c97a] text-[#2f3437] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs hover:bg-[#eab95d] transition-colors cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Xé ngẫu nhiên 1 túi mù
        </button>
      )}

      <div className="grid grid-cols-4 gap-2.5">
        {BLIND_BOX_CARDS.map((card) => {
          const isOpened = openedId === card.id;
          const isLocked = hasOpened && !isOpened;
          return (
            <button
              key={card.id}
              type="button"
              disabled={isLocked}
              onClick={() => openById(card.id)}
              aria-label={
                isOpened
                  ? `Thẻ đã mở số ${card.code}`
                  : isLocked
                    ? `Thẻ số ${card.code} đã khóa`
                    : `Mở thẻ thông điệp số ${card.code}`
              }
              className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center transition-all ${
                isOpened
                  ? 'border-[#2f3437] bg-white shadow-sm scale-[1.03]'
                  : isLocked
                    ? 'border-[#2f3437]/10 bg-[#f2ece2]/65 opacity-50 cursor-not-allowed'
                    : 'border-dashed border-[#6b9e8e]/60 bg-white/90 hover:bg-[#fdf4df] cursor-pointer'
              }`}
            >
              {isLocked ? (
                <Lock className="w-4 h-4 text-[#5c6469]" aria-hidden="true" />
              ) : (
                <span className="text-lg" aria-hidden="true">
                  {isOpened ? '💌' : '🎁'}
                </span>
              )}
              <span className="text-xs font-extrabold text-[#2f3437] mt-0.5">{card.code}</span>
            </button>
          );
        })}
      </div>

      {activeCard && (
        <article
          key={activeCard.id}
          className="blindbox-reveal soft-card p-5 space-y-3 border-2"
          style={{ borderColor: `${activeCard.accent}66` }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
              style={{ backgroundColor: activeCard.accent }}
            >
              Thẻ {activeCard.code} · {activeCard.title}
            </span>
            <button
              type="button"
              onClick={() => void exportBlindBoxCardPng(activeCard)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4f7f70] hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Lưu ảnh
            </button>
          </div>
          <p className="text-base font-semibold leading-relaxed text-[#2f3437]">
            “{activeCard.message}”
          </p>
        </article>
      )}

      <StepActions prevPath="/backpack" nextPath="/promise" nextLabel="Tiếp: Lời hứa nhỏ →" />
    </div>
  );
}
