import { Building2, ExternalLink, MapPin, MessageCircleQuestion, Phone, Printer } from 'lucide-react';
import { SITE_CONFIG, type SupportChannel } from '../config/site';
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

const SUPPORT_TONE_STYLES: Record<
  SupportChannel['accentTone'],
  { card: string; category: string; callBtn: string }
> = {
  school: {
    card: 'bg-[#faf7f2] border-[#6b9e8e]/25 border-l-[#6b9e8e]',
    category: 'text-[#4f7f70]',
    callBtn: 'bg-[#e6f0ec] border-[#6b9e8e]/30 text-[#285e42] hover:bg-[#d7e8e1]',
  },
  external: {
    card: 'bg-[#faf7f2] border-[#f4c97a]/70 border-l-[#e3b055]',
    category: 'text-[#7c5811]',
    callBtn: 'bg-[#fdf4df] border-[#f4c97a]/80 text-[#7c5811] hover:bg-[#fae7be]',
  },
  medical: {
    card: 'bg-[#faf7f2] border-[#d97766]/35 border-l-[#d97766]',
    category: 'text-[#8c2d23]',
    callBtn: 'bg-[#fbeae7] border-[#d97766]/35 text-[#8c2d23] hover:bg-[#f7d8d2]',
  },
};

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
          {SITE_CONFIG.supportChannels.map((channel) => {
            const tone = SUPPORT_TONE_STYLES[channel.accentTone];
            return (
              <article
                key={channel.id}
                className={`rounded-2xl p-3.5 border border-l-4 text-xs space-y-2 print:break-inside-avoid ${
                  channel.isPlaceholder ? 'bg-[#fdf4df]/75 border-[#f4c97a]' : tone.card
                }`}
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <p className={`text-[11px] font-bold ${tone.category}`}>{channel.category}</p>
                    {channel.feeLabel && (
                      <span
                        className={`soft-pill px-2 py-0.5 rounded-full text-[10.5px] font-bold whitespace-nowrap ring-1 ring-inset ${
                          channel.feeTone === 'free'
                            ? 'bg-[#e6f0ec] text-[#285e42] ring-[#6b9e8e]/25'
                            : 'bg-[#fdf4df] text-[#7c5811] ring-[#f4c97a]/70'
                        }`}
                      >
                        {channel.feeLabel}
                      </span>
                    )}
                  </div>
                  <h3 className="text-[13.5px] font-bold leading-snug text-[#2f3437]">
                    {channel.name}
                  </h3>
                </div>

                <div className="space-y-1 text-[#5c6469] leading-relaxed">
                  {channel.room && (
                    <p className="flex items-start gap-1.5 font-semibold text-[#2f3437]">
                      <Building2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#4f7f70]" aria-hidden="true" />
                      <span>{channel.room}</span>
                    </p>
                  )}
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#5c6469]" aria-hidden="true" />
                    <span>{channel.address}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-0.5">
                  <a
                    href={channel.phoneHref}
                    aria-label={`Gọi ${channel.name} qua số ${channel.phone}`}
                    className={`btn-tactile min-h-10 px-3 rounded-xl border text-xs font-bold tabular-nums inline-flex items-center justify-center gap-1.5 whitespace-nowrap ${tone.callBtn}`}
                  >
                    <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{channel.phone}</span>
                  </a>
                  <a
                    href={channel.websiteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Mở ${channel.websiteLabel} của ${channel.name} (mở tab mới)`}
                    className="btn-tactile min-h-10 px-3 rounded-xl bg-white border border-[#2f3437]/14 text-xs font-bold text-[#2f3437] inline-flex items-center justify-center gap-1.5 whitespace-nowrap hover:bg-[#f2ece2]"
                  >
                    <span>{channel.websiteLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#5c6469]" aria-hidden="true" />
                  </a>
                </div>

                <p className="hidden print:block text-[10.5px] text-[#5c6469] break-all">
                  {channel.websiteHref}
                </p>

                {channel.note && (
                  <p className="text-[11px] leading-relaxed text-[#5c6469]">{channel.note}</p>
                )}
              </article>
            );
          })}
        </div>

        <p className="rounded-xl bg-[#fbeae7]/70 border border-[#d97766]/25 px-3.5 py-2.5 text-[11px] leading-relaxed text-[#7e2d23]">
          Trong tình huống khẩn cấp, hãy liên hệ ngay người thân tin cậy hoặc đến cơ sở y tế gần nhất.
        </p>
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
