import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import {
  EMPATHY_COMPARISONS,
  HELP_SEEKING_LINES,
  PRESSURE_STONES,
} from '../data/workshopContent';

interface BackpackPageProps {
  selectedStones: string[];
  droppedStone: string | null;
  onToggleStone: (id: string) => void;
  onDropStone: (id: string) => void;
}

export function BackpackPage({
  selectedStones,
  droppedStone,
  onToggleStone,
  onDropStone,
}: BackpackPageProps) {
  const [showEmpathy, setShowEmpathy] = useState(false);

  const chosen = PRESSURE_STONES.filter((stone) => selectedStones.includes(stone.id));
  const dropped = PRESSURE_STONES.find((stone) => stone.id === droppedStone) ?? null;

  return (
    <div className="section-enter space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Chiếc Balo Áp Lực
        </p>
        <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
          Tối nay bạn muốn đặt xuống điều gì?
        </h1>
        <p className="text-sm text-[#5c6469]">Chọn những “cục đá” đang đè nặng vai bạn.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {PRESSURE_STONES.map((stone) => {
          const active = selectedStones.includes(stone.id);
          return (
            <button
              key={stone.id}
              type="button"
              onClick={() => onToggleStone(stone.id)}
              aria-pressed={active}
              className={`btn-tactile min-h-10 px-3.5 py-2 rounded-full text-xs font-semibold border cursor-pointer ${
                active
                  ? 'bg-[#6b9e8e] border-[#6b9e8e] text-white shadow-[0_8px_18px_-12px_rgba(79,127,112,0.75)]'
                  : 'bg-[#fffdf9] border-[#2f3437]/10 text-[#2f3437] shadow-[0_1px_2px_rgba(47,52,55,0.03)] hover:bg-[#e6f0ec] hover:border-[#6b9e8e]/35'
              }`}
            >
              <span className="mr-1.5" aria-hidden="true">
                {stone.emoji}
              </span>
              {stone.label}
            </button>
          );
        })}
      </div>

      {chosen.length > 0 && (
        <div className="blindbox-reveal soft-card p-4 space-y-2.5">
          <p className="text-xs font-bold text-[#2f3437]">
            Nếu được bỏ xuống MỘT thứ ngay tối nay:
          </p>
          <div className="flex flex-wrap gap-2">
            {chosen.map((stone) => {
              const isDropped = droppedStone === stone.id;
              return (
                <button
                  key={stone.id}
                  type="button"
                  onClick={() => onDropStone(stone.id)}
                  aria-pressed={isDropped}
                  className={`min-h-9 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    isDropped
                      ? 'bg-[#fdf4df] border-[#f4c97a] text-[#7c5811]'
                      : 'bg-[#faf7f2] border-[#2f3437]/10 text-[#5c6469]'
                  }`}
                >
                  {isDropped ? '✓ ' : ''}
                  {stone.emoji} {stone.label}
                </button>
              );
            })}
          </div>
          {dropped && (
            <p className="text-xs leading-relaxed text-[#4f7f70] font-medium">
              Tạm gác “{dropped.label}” sang một bên tối nay nhé. Bạn không cần vác tất cả một mình.
            </p>
          )}
        </div>
      )}

      <div className="soft-card p-4 space-y-2">
        <p className="text-xs font-bold text-[#4f7f70]">Mẫu câu mở lời khi balo quá nặng</p>
        {HELP_SEEKING_LINES.map((line) => (
          <p
            key={line}
            className="text-xs leading-relaxed bg-[#e6f0ec]/75 text-[#2f3437] rounded-xl p-3"
          >
            {line}
          </p>
        ))}
      </div>

      <div className="soft-card overflow-hidden">
        <button
          type="button"
          onClick={() => setShowEmpathy((prev) => !prev)}
          aria-expanded={showEmpathy}
          className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-xs font-bold text-[#2f3437]">
            Khi bạn bè mở lời: Nên tránh vs Nên nói
          </span>
          <ChevronDown
            className={`w-4 h-4 text-[#5c6469] transition-transform ${showEmpathy ? 'rotate-180' : ''}`}
          />
        </button>

        {showEmpathy && (
          <div className="px-4 pb-4 space-y-2.5 border-t border-[#2f3437]/6 pt-3">
            {EMPATHY_COMPARISONS.map((row) => (
              <div key={row.avoid} className="grid grid-cols-1 gap-1.5 text-xs">
                <p className="rounded-xl bg-[#fbeae7] text-[#7e2d23] px-3 py-2">
                  <strong className="mr-1">❌</strong>
                  {row.avoid}
                </p>
                <p className="rounded-xl bg-[#e6f0ec] text-[#285e42] px-3 py-2">
                  <strong className="mr-1">✅</strong>
                  {row.say}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <StepActions prevPath="/check-in" nextPath="/blindbox" nextLabel="Tiếp: Mở Blind Box →" />
    </div>
  );
}
