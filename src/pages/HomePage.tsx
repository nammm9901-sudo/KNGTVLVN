import { ArrowRight, Gift, HeartHandshake, MessageCircleQuestion } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildHashHref } from '../lib/hashRoute';

interface HomePageProps {
  hasProgress: boolean;
  onResetJourney: () => void;
}

export function HomePage({ hasProgress, onResetJourney }: HomePageProps) {
  return (
    <div className="section-enter space-y-5">
      <section className="soft-card relative overflow-hidden p-6 pt-7 text-center space-y-4">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1.5 bg-[#6b9e8e]"
        />

        <span className="soft-pill inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4f7f70] bg-[#e6f0ec] ring-1 ring-inset ring-[#6b9e8e]/20 px-3 py-1 rounded-full">
          {SITE_CONFIG.courseLabel}
        </span>

        <div className="space-y-1.5">
          <h1 className="text-[2rem] leading-tight font-extrabold tracking-[-0.03em] text-[#2f3437]">
            {SITE_CONFIG.programName}
          </h1>
          <p className="text-xs font-extrabold tracking-[0.22em] text-[#4f7f70]">
            &amp; {SITE_CONFIG.programTagline}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#5c6469] max-w-sm mx-auto">
          {SITE_CONFIG.subtitle}
        </p>

        <blockquote className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a]/75 border-l-4 border-l-[#e3b055] p-4 text-left text-[13.5px] font-medium leading-relaxed text-[#2f3437]">
          “{SITE_CONFIG.coreMessage}”
        </blockquote>

        <div className="pt-1 space-y-2.5">
          <a
            href={buildHashHref('/check-in')}
            className="btn-primary-sage w-full min-h-13 px-6 rounded-2xl text-white font-bold text-base inline-flex items-center justify-center gap-2"
          >
            Bắt đầu (4 bước)
            <ArrowRight className="w-4.5 h-4.5" />
          </a>

          <a
            href={buildHashHref('/blindbox')}
            className="btn-tactile w-full min-h-11 px-5 rounded-2xl bg-[#fffdf9] border border-[#6b9e8e]/35 text-[#4f7f70] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#e6f0ec]"
          >
            <Gift className="w-4 h-4" />
            Xé ngay Blind Box thông điệp
          </a>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3" aria-label="Lối tắt nhanh">
        <a
          href={buildHashHref('/questions')}
          className="soft-card btn-tactile p-4 flex flex-col gap-2 hover:-translate-y-0.5 hover:bg-[#fdf4df]/60"
        >
          <span className="w-10 h-10 rounded-xl bg-[#fdf4df] ring-1 ring-inset ring-[#f4c97a]/55 text-[#9b6e19] flex items-center justify-center">
            <MessageCircleQuestion className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Gửi câu hỏi</span>
          <span className="text-xs text-[#5c6469]">Hỏi đáp ẩn danh</span>
        </a>

        <a
          href={buildHashHref('/handbook', 'support')}
          className="soft-card btn-tactile p-4 flex flex-col gap-2 hover:-translate-y-0.5 hover:bg-[#fbeae7]/55"
        >
          <span className="w-10 h-10 rounded-xl bg-[#fbeae7] ring-1 ring-inset ring-[#d97766]/35 text-[#b44b3c] flex items-center justify-center">
            <HeartHandshake className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Kênh hỗ trợ</span>
          <span className="text-xs text-[#5c6469]">Liên hệ &amp; cẩm nang</span>
        </a>
      </section>

      {hasProgress && (
        <div className="text-center">
          <button
            type="button"
            onClick={onResetJourney}
            className="text-xs font-medium text-[#5c6469] underline underline-offset-4 hover:text-[#2f3437] cursor-pointer"
          >
            Làm mới hành trình trên máy này
          </button>
        </div>
      )}
    </div>
  );
}
