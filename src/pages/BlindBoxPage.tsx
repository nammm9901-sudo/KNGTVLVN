import { useState } from 'react';
import { Download, Sparkles } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { BLIND_BOX_CARDS, type BlindBoxCard } from '../data/workshopContent';
import { exportBlindBoxCardPng } from '../lib/cardExport';

interface BlindBoxPageProps {
  openedCardIds: number[];
  onOpenCard: (id: number) => void;
}

export function BlindBoxPage({ openedCardIds, onOpenCard }: BlindBoxPageProps) {
  const [activeCardId, setActiveCardId] = useState<number | null>(
    openedCardIds.length > 0 ? openedCardIds[openedCardIds.length - 1] : null,
  );
  const [showAll, setShowAll] = useState(false);

  const activeCard: BlindBoxCard | null =
    BLIND_BOX_CARDS.find((card) => card.id === activeCardId) ?? null;

  function openById(id: number) {
    onOpenCard(id);
    setActiveCardId(id);
  }

  function handleRandomOpen() {
    const unopened = BLIND_BOX_CARDS.filter((card) => !openedCardIds.includes(card.id));
    const pool = unopened.length > 0 ? unopened : BLIND_BOX_CARDS;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openById(pick.id);
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Blind Box Thông Điệp
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">Chọn 1 túi mù dành cho bạn</h1>
        <p className="text-sm text-[#5c6469]">
          Đã mở {openedCardIds.length}/{BLIND_BOX_CARDS.length} thẻ.
        </p>
      </div>

      <button
        type="button"
        onClick={handleRandomOpen}
        className="w-full min-h-12 px-5 rounded-2xl bg-[#f4c97a] text-[#2f3437] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-xs hover:bg-[#eab95d] transition-colors cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        Xé ngẫu nhiên 1 túi mù
      </button>

      <div className="grid grid-cols-4 gap-2.5">
        {BLIND_BOX_CARDS.map((card) => {
          const opened = openedCardIds.includes(card.id);
          const selected = activeCardId === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => openById(card.id)}
              aria-label={`Mở thẻ thông điệp số ${card.code}`}
              className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                selected
                  ? 'border-[#2f3437] bg-white shadow-sm scale-[1.03]'
                  : opened
                    ? 'border-[#6b9e8e]/50 bg-[#e6f0ec]'
                    : 'border-dashed border-[#6b9e8e]/60 bg-white/90 hover:bg-[#fdf4df]'
              }`}
            >
              <span className="text-lg">{opened ? '💌' : '🎁'}</span>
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

      <div className="text-center">
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="text-xs font-semibold text-[#4f7f70] underline underline-offset-4 cursor-pointer"
        >
          {showAll ? 'Thu gọn danh sách' : 'Xem trọn bộ 8 thông điệp'}
        </button>
      </div>

      {showAll && (
        <div className="space-y-2.5">
          {BLIND_BOX_CARDS.map((card) => (
            <div key={card.id} className="soft-card p-4 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold" style={{ color: card.accent }}>
                  Thẻ {card.code} – {card.title}
                </p>
                <button
                  type="button"
                  onClick={() => void exportBlindBoxCardPng(card)}
                  className="text-[11px] font-semibold text-[#5c6469] hover:text-[#2f3437] cursor-pointer"
                >
                  Tải PNG
                </button>
              </div>
              <p className="text-xs leading-relaxed text-[#2f3437]">“{card.message}”</p>
            </div>
          ))}
        </div>
      )}

      <StepActions prevPath="/backpack" nextPath="/promise" nextLabel="Tiếp: Lời hứa nhỏ →" />
    </div>
  );
}
