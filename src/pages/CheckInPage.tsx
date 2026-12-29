import { StepActions } from '../components/AppShell';
import { WEATHER_OPTIONS, type WeatherId } from '../data/workshopContent';

interface CheckInPageProps {
  weather: WeatherId | null;
  onSelectWeather: (id: WeatherId) => void;
}

export function CheckInPage({ weather, onSelectWeather }: CheckInPageProps) {
  const selected = WEATHER_OPTIONS.find((item) => item.id === weather) ?? null;

  return (
    <div className="section-enter space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Thời Tiết Nội Tâm
        </p>
        <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
          Hôm nay “pin tinh thần” của bạn thế nào?
        </h1>
        <p className="text-sm text-[#5c6469]">Chạm 1 ô thật với cảm giác lúc này.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {WEATHER_OPTIONS.map((option) => {
          const active = option.id === weather;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onSelectWeather(option.id)}
              aria-pressed={active}
              className={`btn-tactile text-left rounded-2xl p-3.5 border-2 cursor-pointer flex flex-col justify-start gap-2.5 ${
                active
                  ? `${option.bgClass} ${option.borderClass} shadow-[0_12px_24px_-16px_rgba(47,52,55,0.28)] scale-[1.01]`
                  : 'bg-[#fffdf9] border-[#2f3437]/8 shadow-[0_1px_2px_rgba(47,52,55,0.03),0_8px_20px_-16px_rgba(47,52,55,0.18)] hover:border-[#6b9e8e]/50 hover:-translate-y-0.5'
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl ${
                    active ? 'bg-white/75 ring-1 ring-inset ring-white' : 'bg-[#faf7f2]'
                  }`}
                  aria-hidden="true"
                >
                  {option.emoji}
                </span>
                <span className="text-[11px] font-bold tabular-nums text-[#4f7f70] bg-[#e6f0ec] ring-1 ring-inset ring-[#6b9e8e]/20 px-2 py-0.5 rounded-full whitespace-nowrap">
                  {option.battery}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-sm font-extrabold text-[#2f3437]">{option.label}</p>
                <p className="text-[11.5px] leading-snug text-[#5c6469]">{option.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {selected ? (
        <div
          className={`blindbox-reveal rounded-2xl p-4 border ${selected.bgClass} ${selected.borderClass}/70 space-y-1`}
        >
          <p className="text-xs font-bold text-[#2f3437]">
            {selected.emoji} {selected.label} · {selected.battery}
          </p>
          <p className="text-sm leading-relaxed text-[#2f3437]">{selected.warmReply}</p>
        </div>
      ) : (
        <p className="text-center text-xs text-[#5c6469]">
          Ai cũng có những ngày thời tiết xấu — không cần chọn đáp án “đẹp”.
        </p>
      )}

      <StepActions prevPath="/" nextPath="/questions" nextLabel="Tiếp: Đặt câu hỏi →" />
    </div>
  );
}
