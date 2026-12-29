import { Download, Lock, Sparkles } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { BLIND_BOX_CARDS, type BlindBoxCard } from '../data/workshopContent';
import { exportBlindBoxCardPng } from '../lib/cardExport';

interface BlindBoxPageProps {
  openedCardIds: number[];
  openedBoxNumber: number | null;
  onOpenCard: (boxNumber: number, cardId: number) => void;
}

const BOX_NUMBERS = BLIND_BOX_CARDS.map((_, index) => index + 1);
const TOTAL_BOXES = BOX_NUMBERS.length;
const TOTAL_BOXES_LABEL = String(TOTAL_BOXES).padStart(2, '0');

function pickRandomItem<T>(items: T[]): T {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    crypto.getRandomValues(buffer);
    return items[buffer[0] % items.length];
  }
  return items[Math.floor(Math.random() * items.length)];
}

export function BlindBoxPage({ openedCardIds, openedBoxNumber, onOpenCard }: BlindBoxPageProps) {
  const openedCardId = openedCardIds[0] ?? null;
  const hasOpened = openedCardId !== null;
  const resolvedBoxNumber = hasOpened ? (openedBoxNumber ?? openedCardId) : null;
  const activeCard: BlindBoxCard | null =
    BLIND_BOX_CARDS.find((card) => card.id === openedCardId) ?? null;

  function openBox(boxNumber: number) {
    if (hasOpened) return;
    // Random quote from all messages regardless of which box number was tapped.
    const randomCard = pickRandomItem(BLIND_BOX_CARDS);
    onOpenCard(boxNumber, randomCard.id);
  }

  function handleRandomOpen() {
    if (hasOpened) return;
    openBox(pickRandomItem(BOX_NUMBERS));
  }

  return (
    <div className="section-enter space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Thông Điệp Yêu Thương Nhỏ
        </p>
        <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
          {hasOpened ? 'Thông điệp dành riêng cho bạn' : 'Chọn 1 túi mù dành cho bạn'}
        </h1>
        <p className="text-sm text-[#5c6469]">
          {hasOpened
            ? 'Mỗi bạn chỉ được mở 1 túi mù thôi nhé.'
            : `${TOTAL_BOXES} thông điệp được xáo ngẫu nhiên trong ${TOTAL_BOXES} hộp — bạn chỉ mở duy nhất 1 hộp.`}
        </p>
      </div>

      {!hasOpened && (
        <button
          type="button"
          onClick={handleRandomOpen}
          className="btn-tactile w-full min-h-12 px-5 rounded-2xl bg-gradient-to-b from-[#f8d48c] to-[#f1c067] text-[#2f3437] text-sm font-extrabold inline-flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_10px_22px_-14px_rgba(180,124,28,0.6)] hover:brightness-[0.98] cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
          Xé ngẫu nhiên 1 túi mù
        </button>
      )}

      <div className="grid grid-cols-5 gap-2">
        {BOX_NUMBERS.map((boxNum) => {
          const boxCode = String(boxNum).padStart(2, '0');
          const isOpened = resolvedBoxNumber === boxNum;
          const isLocked = hasOpened && !isOpened;
          return (
            <button
              key={boxNum}
              type="button"
              disabled={isLocked}
              onClick={() => openBox(boxNum)}
              aria-label={
                isOpened
                  ? `Hộp đã mở số ${boxCode}`
                  : isLocked
                    ? `Hộp số ${boxCode} đã khóa`
                    : `Mở hộp bí mật số ${boxCode}`
              }
              className={`btn-tactile aspect-square rounded-2xl border-2 flex flex-col items-center justify-center ${
                isOpened
                  ? 'border-[#2f3437] bg-[#fffdf9] shadow-[0_10px_20px_-14px_rgba(47,52,55,0.38)] scale-[1.03]'
                  : isLocked
                    ? 'border-[#2f3437]/10 bg-[#f2ece2]/70 opacity-50 cursor-not-allowed'
                    : 'border-dashed border-[#6b9e8e]/55 bg-gradient-to-b from-[#fffdf9] to-[#f7f2e8] shadow-[0_1px_2px_rgba(47,52,55,0.04)] hover:from-[#fdf4df] hover:to-[#fae9c1] hover:border-[#e3b055] hover:-translate-y-0.5 cursor-pointer'
              }`}
            >
              {isLocked ? (
                <Lock className="w-4 h-4 text-[#5c6469]" aria-hidden="true" />
              ) : (
                <span className="text-lg" aria-hidden="true">
                  {isOpened ? '💌' : '🎁'}
                </span>
              )}
              <span className="text-xs font-extrabold text-[#2f3437] mt-0.5">{boxCode}</span>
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
              Hộp {String(resolvedBoxNumber).padStart(2, '0')} · {activeCard.title}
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
          <p className="text-[11px] text-[#5c6469]">
            Thông điệp ngẫu nhiên #{activeCard.code} / {TOTAL_BOXES_LABEL}
          </p>
        </article>
      )}

      <StepActions prevPath="/backpack" nextPath="/promise" nextLabel="Tiếp: Lời hứa nhỏ →" />
    </div>
  );
}
