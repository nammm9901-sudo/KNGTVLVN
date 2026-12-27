import { Printer } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  BLIND_BOX_CARDS,
  EMPATHY_COMPARISONS,
  HELP_SEEKING_LINES,
  SAFETY_PRINCIPLES,
  WHEN_TO_SEEK_HELP,
} from '../data/workshopContent';
import { buildHashHref } from '../lib/hashRoute';

const THRESHOLD_ROWS = [
  { label: '🟢 Bình thường', d: '0–9', a: '0–7', s: '0–14' },
  { label: '🟡 Nhẹ', d: '10–13', a: '8–9', s: '15–18' },
  { label: '🟠 Vừa', d: '14–20', a: '10–14', s: '19–25' },
  { label: '🔴 Nặng', d: '21–27', a: '15–19', s: '26–33' },
  { label: '🚨 Rất nặng', d: '≥ 28', a: '≥ 20', s: '≥ 34' },
];

interface HandbookPageProps {
  openedCardId: number | null;
}

export function HandbookPage({ openedCardId }: HandbookPageProps) {
  const openedCard = BLIND_BOX_CARDS.find((card) => card.id === openedCardId) ?? null;

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            Mini Handbook
          </p>
          <h1 className="text-2xl font-extrabold text-[#2f3437]">Bỏ túi tự chăm sóc</h1>
          <p className="text-sm text-[#5c6469]">
            {SITE_CONFIG.programName} – “{SITE_CONFIG.programTagline}”
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="no-print px-3.5 min-h-10 rounded-xl bg-white border border-[#2f3437]/12 text-xs font-bold text-[#2f3437] inline-flex items-center gap-1.5 hover:bg-[#e6f0ec] cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" />
          In / Lưu PDF
        </button>
      </div>

      <section id="support" className="soft-card p-5 space-y-3 border-2 border-[#d97766]/45 scroll-mt-20">
        <h2 className="text-base font-extrabold text-[#2f3437]">
          Khi nào cần mở lời tìm chuyên gia &amp; Kênh hỗ trợ
        </h2>
        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#5c6469]">
          {WHEN_TO_SEEK_HELP.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className="space-y-2.5 pt-1">
          {SITE_CONFIG.supportChannels.map((channel) => (
            <div
              key={channel.id}
              className={`rounded-2xl p-3.5 border text-xs space-y-1 ${
                channel.isPlaceholder
                  ? 'bg-[#fdf4df]/75 border-[#f4c97a]'
                  : 'bg-[#faf7f2] border-[#2f3437]/10'
              }`}
            >
              <p className="font-bold text-[#4f7f70]">{channel.category}</p>
              <p className="font-bold text-[#2f3437]">{channel.name}</p>
              <p className="text-[#5c6469]">{channel.detail}</p>
              {channel.contactHref ? (
                <a
                  href={channel.contactHref}
                  className="inline-block font-bold text-[#2f3437] underline underline-offset-2"
                >
                  {channel.contactLabel}
                </a>
              ) : (
                <p className="font-semibold text-[#2f3437]">{channel.contactLabel}</p>
              )}
              {channel.note && <p className="text-[11px] text-[#5c6469]">{channel.note}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="soft-card p-5 space-y-3">
        <h2 className="text-base font-extrabold text-[#2f3437]">Mẹo tự chăm sóc nhanh</h2>
        <div className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed">
          <div className="rounded-xl bg-[#fdf4df] p-3">
            <strong>1. Cắt nhỏ 15 phút:</strong> Đặt đồng hồ 15 phút làm đúng 1 việc nhỏ nhất khi deadline quá lớn.
          </div>
          <div className="rounded-xl bg-[#faf7f2] border border-[#2f3437]/8 p-3">
            <strong>2. Self-talk tử tế:</strong> Nói chuyện với chính mình nhẹ nhàng như cách bạn an ủi đứa bạn thân.
          </div>
        </div>
      </section>

      <section className="soft-card p-5 space-y-3">
        <h2 className="text-base font-extrabold text-[#2f3437]">Mẫu câu giao tiếp hỗ trợ</h2>
        <div className="space-y-2 text-xs">
          {HELP_SEEKING_LINES.map((line) => (
            <p key={line} className="rounded-xl bg-[#e6f0ec]/70 p-3 text-[#2f3437]">
              {line}
            </p>
          ))}
        </div>
        <div className="space-y-2 pt-1 text-xs">
          {EMPATHY_COMPARISONS.map((pair) => (
            <div key={pair.avoid} className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <p className="rounded-xl bg-[#fbeae7] px-3 py-2 text-[#7e2d23]">❌ {pair.avoid}</p>
              <p className="rounded-xl bg-[#e6f0ec] px-3 py-2 text-[#285e42]">✅ {pair.say}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="soft-card p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#2f3437]">Bảng đèn tín hiệu DASS-21 (điểm ×2)</h2>
          <a href={buildHashHref('/dass-21')} className="no-print text-xs font-bold text-[#4f7f70] hover:underline">
            Tự làm →
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="border-b border-[#2f3437]/12 text-[#5c6469]">
                <th className="py-2 pr-2">Mức độ</th>
                <th className="py-2 px-2">Trầm cảm (D)</th>
                <th className="py-2 px-2">Lo âu (A)</th>
                <th className="py-2 pl-2">Stress (S)</th>
              </tr>
            </thead>
            <tbody>
              {THRESHOLD_ROWS.map((row) => (
                <tr key={row.label} className="border-b border-[#2f3437]/6 last:border-0">
                  <td className="py-2 pr-2 font-semibold text-[#2f3437]">{row.label}</td>
                  <td className="py-2 px-2 tabular-nums">{row.d}</td>
                  <td className="py-2 px-2 tabular-nums">{row.a}</td>
                  <td className="py-2 pl-2 tabular-nums">{row.s}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-[11px] leading-relaxed text-[#5c6469]">
          {SAFETY_PRINCIPLES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="soft-card p-5 space-y-3">
        <h2 className="text-base font-extrabold text-[#2f3437]">Thông điệp Blind Box của bạn</h2>
        {openedCard ? (
          <div className="rounded-2xl bg-[#faf7f2] border border-[#2f3437]/8 p-4 space-y-1.5">
            <p className="text-xs font-bold" style={{ color: openedCard.accent }}>
              Thẻ {openedCard.code} – {openedCard.title}
            </p>
            <p className="text-sm leading-relaxed text-[#2f3437]">“{openedCard.message}”</p>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#fdf4df]/70 border border-[#f4c97a] p-4 flex items-center justify-between gap-3">
            <p className="text-xs text-[#7c5811]">Bạn chưa mở túi mù của mình (chỉ mở 1 lần).</p>
            <a
              href={buildHashHref('/blindbox')}
              className="no-print shrink-0 px-3 py-2 rounded-xl bg-[#f4c97a] text-[#2f3437] text-xs font-bold"
            >
              Mở ngay →
            </a>
          </div>
        )}
      </section>
    </div>
  );
}
