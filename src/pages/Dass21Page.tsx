import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  HeartHandshake,
  ShieldCheck,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  DASS21_ITEMS,
  DASS21_METADATA,
  DASS21_SCALE_OPTIONS,
  type Dass21Value,
} from '../data/dass21';
import { THREE_NO_COMMITMENTS } from '../data/workshopContent';
import { ambientPad } from '../lib/ambientSound';
import {
  calculateDass21,
  findMissingItemIds,
  shouldShowUrgentSupport,
  type Dass21Result,
} from '../lib/dass21Scoring';
import { buildHashHref } from '../lib/hashRoute';

type Stage = 'gate' | 'quiz' | 'result';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function Dass21Page() {
  const [stage, setStage] = useState<Stage>('gate');
  const [answers, setAnswers] = useState<Partial<Record<number, Dass21Value>>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(7 * 60);
  const [soundOn, setSoundOn] = useState(false);
  const [result, setResult] = useState<Dass21Result | null>(null);
  const [missingHint, setMissingHint] = useState<string | null>(null);
  const advanceTimerRef = useRef<number | null>(null);

  function clearAdvanceTimer() {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }

  useEffect(() => {
    if (stage !== 'quiz') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [stage]);

  useEffect(() => {
    return () => {
      clearAdvanceTimer();
      ambientPad.stop();
    };
  }, []);

  function toggleSound() {
    if (soundOn) {
      ambientPad.stop();
      setSoundOn(false);
    } else {
      const ok = ambientPad.start();
      setSoundOn(ok);
    }
  }

  function handleClear() {
    clearAdvanceTimer();
    ambientPad.stop();
    setSoundOn(false);
    setAnswers({});
    setCurrentIdx(0);
    setResult(null);
    setMissingHint(null);
    setSecondsLeft(7 * 60);
    setStage('gate');
  }

  function handlePickAnswer(itemId: number, value: Dass21Value) {
    clearAdvanceTimer();
    const updated: Partial<Record<number, Dass21Value>> = {
      ...answers,
      [itemId]: value,
    };
    setAnswers(updated);
    setMissingHint(null);

    if (currentIdx < DASS21_ITEMS.length - 1) {
      advanceTimerRef.current = window.setTimeout(() => {
        setCurrentIdx((prev) => Math.min(DASS21_ITEMS.length - 1, prev + 1));
        advanceTimerRef.current = null;
      }, 140);
    } else {
      const missing = findMissingItemIds(updated);
      if (missing.length === 0) {
        const computed = calculateDass21(updated);
        setResult(computed);
        setStage('result');
        ambientPad.stop();
        setSoundOn(false);
      } else {
        const firstMissingIdx = DASS21_ITEMS.findIndex((q) => q.id === missing[0]);
        setMissingHint(`Còn ${missing.length} câu chưa chọn (câu ${missing.join(', ')}).`);
        if (firstMissingIdx !== -1) {
          advanceTimerRef.current = window.setTimeout(() => {
            setCurrentIdx(firstMissingIdx);
            advanceTimerRef.current = null;
          }, 450);
        }
      }
    }
  }

  const externalOnly =
    SITE_CONFIG.dass21Mode === 'external' && Boolean(SITE_CONFIG.externalDass21Url);
  const showExternalLink =
    (SITE_CONFIG.dass21Mode === 'external' || SITE_CONFIG.dass21Mode === 'both') &&
    Boolean(SITE_CONFIG.externalDass21Url);

  if (stage === 'gate') {
    return (
      <div className="space-y-4">
        <div className="space-y-1 text-center">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            Tự Sàng Lọc DASS-21
          </p>
          <h1 className="text-2xl font-extrabold text-[#2f3437]">Cam kết 3 KHÔNG</h1>
          <p className="text-sm text-[#5c6469]">Khoảng dừng riêng tư 21 câu hỏi (7 ngày qua).</p>
        </div>

        <section className="soft-card p-5 space-y-3">
          {THREE_NO_COMMITMENTS.map((item, idx) => (
            <div key={item.title} className="flex gap-3 items-start">
              <span className="w-7 h-7 rounded-full bg-[#e6f0ec] text-[#4f7f70] font-extrabold text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div>
                <p className="text-sm font-bold text-[#2f3437]">{item.title}</p>
                <p className="text-xs text-[#5c6469] leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </section>

        {!DASS21_METADATA.verified && !externalOnly && (
          <div className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a] p-3.5 flex gap-2.5 text-xs leading-relaxed text-[#7c5811]">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{DASS21_METADATA.sourceNote}</span>
          </div>
        )}

        <div className="space-y-2.5">
          {!externalOnly && (
            <button
              type="button"
              onClick={() => setStage('quiz')}
              className="w-full min-h-12 px-5 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#4f7f70] transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              Tôi hiểu và muốn tự làm (21 câu)
            </button>
          )}

          {showExternalLink && (
            <a
              href={SITE_CONFIG.externalDass21Url}
              target="_blank"
              rel="noreferrer"
              className="w-full min-h-11 px-5 rounded-2xl bg-white border border-[#6b9e8e]/40 text-[#4f7f70] text-sm font-semibold inline-flex items-center justify-center gap-2"
            >
              Mở biểu mẫu Google Form dự phòng
              <ExternalLink className="w-4 h-4" />
            </a>
          )}

          <a
            href={buildHashHref('/backpack')}
            className="w-full min-h-11 px-5 rounded-2xl border border-[#2f3437]/12 bg-white/80 text-sm font-semibold text-[#5c6469] inline-flex items-center justify-center hover:bg-[#f2ece2]"
          >
            Bỏ qua &amp; đi tiếp →
          </a>
        </div>
      </div>
    );
  }

  if (stage === 'quiz') {
    const item = DASS21_ITEMS[currentIdx];
    const pickedValue = answers[item.id];
    const answeredCount = DASS21_ITEMS.filter((q) => answers[q.id] !== undefined).length;
    const progress = (answeredCount / DASS21_ITEMS.length) * 100;

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#5c6469]">
          <span className="tabular-nums">
            Câu {currentIdx + 1}/{DASS21_ITEMS.length}
          </span>
          <div className="flex items-center gap-2">
            <span className="tabular-nums bg-white px-2.5 py-1 rounded-full border border-[#2f3437]/8">
              ⏱ {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundOn ? 'Tắt nhạc nền' : 'Bật nhạc nền dịu'}
              className="w-8 h-8 rounded-full bg-white border border-[#2f3437]/10 inline-flex items-center justify-center text-[#4f7f70] cursor-pointer"
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <div className="h-1.5 rounded-full bg-[#f2ece2] overflow-hidden">
          <div
            className="h-full bg-[#6b9e8e] transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>

        <article key={item.id} className="blindbox-reveal soft-card p-5 space-y-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6b9e8e]">
            Trong 7 ngày gần nhất…
          </p>
          <h2 className="text-lg font-bold leading-snug text-[#2f3437]">{item.text}</h2>

          <div className="space-y-2">
            {DASS21_SCALE_OPTIONS.map((option) => {
              const active = pickedValue === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handlePickAnswer(item.id, option.value)}
                  aria-pressed={active}
                  className={`w-full min-h-12 px-4 py-3 rounded-2xl border-2 text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-[#e6f0ec] border-[#6b9e8e] text-[#2f3437] font-bold'
                      : 'bg-white border-[#2f3437]/8 text-[#2f3437] hover:border-[#6b9e8e]/50'
                  }`}
                >
                  <span className="text-sm">{option.label}</span>
                  <span className="text-xs font-extrabold text-[#4f7f70] shrink-0">
                    {option.value}
                  </span>
                </button>
              );
            })}
          </div>
        </article>

        {missingHint && (
          <p className="text-xs font-medium text-center text-[#8d4517] bg-[#fdeee3] rounded-xl px-3 py-2">
            {missingHint}
          </p>
        )}

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
            className="px-4 min-h-10 rounded-xl border border-[#2f3437]/12 bg-white text-xs font-semibold text-[#5c6469] disabled:opacity-40 cursor-pointer"
          >
            ← Câu trước
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="text-xs font-medium text-[#5c6469] underline underline-offset-4 cursor-pointer"
          >
            Dừng lại
          </button>
          <button
            type="button"
            disabled={currentIdx >= DASS21_ITEMS.length - 1}
            onClick={() => setCurrentIdx((prev) => Math.min(DASS21_ITEMS.length - 1, prev + 1))}
            className="px-4 min-h-10 rounded-xl border border-[#2f3437]/12 bg-white text-xs font-semibold text-[#5c6469] disabled:opacity-40 cursor-pointer"
          >
            Câu sau →
          </button>
        </div>

        {answeredCount === DASS21_ITEMS.length && (
          <button
            type="button"
            onClick={() => {
              setResult(calculateDass21(answers));
              setStage('result');
              ambientPad.stop();
              setSoundOn(false);
            }}
            className="w-full min-h-12 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold cursor-pointer"
          >
            Xem kết quả ngay →
          </button>
        )}
      </div>
    );
  }

  if (!result) return null;
  const urgent = shouldShowUrgentSupport(result);
  const rows = [result.S, result.A, result.D];

  return (
    <div className="space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Kết Quả Riêng Tư (Đã nhân 2)
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">Đọc vị con số, không tự dán nhãn</h1>
        <p className="text-xs text-[#5c6469]">
          Như đèn báo trên xe máy — chỉ nhắc bạn lắng nghe năng lượng, không phải chẩn đoán bệnh.
        </p>
      </div>

      {urgent && (
        <div className="rounded-2xl bg-[#fbeae7] border-2 border-[#d97766] p-4 space-y-2.5">
          <div className="flex items-start gap-2 text-[#8c2d23]">
            <HeartHandshake className="w-5 h-5 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold">Mức tín hiệu đang cao — bạn không cần gồng một mình</p>
              <p className="text-xs leading-relaxed">
                Hãy cân nhắc mở lời với người bạn tin cậy hoặc liên hệ Phòng Tham vấn / chuyên gia tâm lý để được đánh giá chính xác hơn.
              </p>
            </div>
          </div>
          <a
            href={buildHashHref('/handbook', 'support')}
            className="w-full min-h-10 rounded-xl bg-[#b33227] text-white text-xs font-bold inline-flex items-center justify-center"
          >
            Xem kênh hỗ trợ ngay →
          </a>
        </div>
      )}

      <div className="space-y-3">
        {rows.map((entry) => {
          const widthPct = Math.min(100, Math.round((entry.score / 42) * 100));
          return (
            <div key={entry.subscale} className="soft-card p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#2f3437]">{entry.label}</p>
                <span
                  className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${entry.band.badgeClass}`}
                >
                  {entry.band.emoji} {entry.band.label}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#f2ece2] overflow-hidden">
                <div
                  className={`h-full rounded-full ${entry.band.barClass}`}
                  style={{ width: `${Math.max(4, widthPct)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-[#5c6469]">
                <span>Điểm thô: {entry.rawScore}</span>
                <span className="font-bold text-[#2f3437]">Điểm chuẩn (×2): {entry.score}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#5c6469]">{entry.band.meaning}</p>
            </div>
          );
        })}
      </div>

      <div className="space-y-2 pt-1">
        <a
          href={buildHashHref('/blindbox')}
          className="w-full min-h-12 px-5 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold inline-flex items-center justify-center hover:bg-[#4f7f70]"
        >
          Mở Blind Box thông điệp →
        </a>
        <div className="grid grid-cols-2 gap-2">
          <a
            href={buildHashHref('/handbook')}
            className="min-h-11 rounded-2xl bg-[#fdf4df] border border-[#f4c97a] text-[#7c5811] text-xs font-bold inline-flex items-center justify-center"
          >
            Mini Handbook
          </a>
          <button
            type="button"
            onClick={handleClear}
            className="min-h-11 rounded-2xl border border-[#2f3437]/12 bg-white text-[#5c6469] text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Xoá kết quả ngay
          </button>
        </div>
      </div>
    </div>
  );
}
