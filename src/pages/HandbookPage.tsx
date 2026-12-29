import { MessageCircleQuestion, Printer } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  BLIND_BOX_CARDS,
  EMPATHY_COMPARISONS,
  HELP_SEEKING_LINES,
  SAFETY_PRINCIPLES,
  WHEN_TO_SEEK_HELP,
} from '../data/workshopContent';
import { buildHashHref } from '../lib/hashRoute';

interface HandbookPageProps {
  openedCardId: number | null;
}

export function HandbookPage({ openedCardId }: HandbookPageProps) {
  const openedCard = BLIND_BOX_CARDS.find((card) => card.id === openedCardId) ?? null;

  return (
    <div className="section-enter space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            Mini Handbook
          </p>
          <h1 className="text-2xl font-extrabold tracking-[-0.02em] text-[#2f3437]">
            Bỏ túi đối đầu áp lực
          </h1>
          <p className="text-sm text-[#5c6469]">
            {SITE_CONFIG.programName} &amp; {SITE_CONFIG.programTagline}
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

      <section className="soft-card cv-auto p-5 space-y-3">
        <h2 className="text-base font-extrabold text-[#2f3437]">
          Hệ thống biện pháp đối đầu (3 cấp độ)
        </h2>
        <div className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed">
          <div className="rounded-xl bg-[#fbeae7]/75 p-3 space-y-1">
            <p className="font-bold text-[#8c2d23]">Tầng 1 — Cấp tốc (1–5 phút)</p>
            <p className="text-[#2f3437]">
              Box Breathing (4–4–4–4) hoặc 4–7–8; Grounding 5–4–3–2–1 kéo tâm trí về hiện tại;
              Brain Dump 2 phút + khoanh tròn 1 việc nhỏ nhất làm ngay.
            </p>
          </div>
          <div className="rounded-xl bg-[#fdf4df] p-3 space-y-1">
            <p className="font-bold text-[#7c5811]">Tầng 2 — Tạm thời (Vài ngày – 2 tuần)</p>
            <p className="text-[#2f3437]">
              Chia nhỏ đầu việc (Chunking) + Ma trận Eisenhower; Pomodoro 25/5 hoặc 50/10; hạ cầu
              toàn có chủ đích (&ldquo;Done is better than perfect&rdquo;); Body doubling và hỏi đúng người.
            </p>
          </div>
          <div className="rounded-xl bg-[#e6f0ec]/75 p-3 space-y-1">
            <p className="font-bold text-[#285e42]">Tầng 3 — Lâu dài (Cả học kỳ)</p>
            <p className="text-[#2f3437]">
              Gom deadline vào 1 lịch chung + Buffer Time 2–3 ngày; Cognitive Reframing &amp; Growth
              Mindset; giữ giấc ngủ, ăn uống, vận động nhẹ và mạng lưới hỗ trợ.
            </p>
          </div>
        </div>
      </section>

      <section className="soft-card cv-auto p-5 space-y-3">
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
          <h2 className="text-base font-extrabold text-[#2f3437]">Nguyên tắc an toàn &amp; bảo mật</h2>
          <a
            href={buildHashHref('/questions')}
            className="no-print text-xs font-bold text-[#4f7f70] hover:underline inline-flex items-center gap-1"
          >
            <MessageCircleQuestion className="w-3.5 h-3.5" />
            Gửi câu hỏi →
          </a>
        </div>
        <ul className="list-disc pl-5 space-y-1 text-xs leading-relaxed text-[#5c6469]">
          {SAFETY_PRINCIPLES.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <section className="soft-card p-5 space-y-3">
        <h2 className="text-base font-extrabold text-[#2f3437]">Thông điệp yêu thương của bạn</h2>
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
