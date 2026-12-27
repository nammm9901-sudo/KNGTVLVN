import { ArrowRight, BookOpen, Gift, HeartHandshake, QrCode, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildHashHref } from '../lib/hashRoute';

interface HomePageProps {
  hasProgress: boolean;
  onResetJourney: () => void;
}

export function HomePage({ hasProgress, onResetJourney }: HomePageProps) {
  return (
    <div className="space-y-5">
      <section className="soft-card p-6 text-center space-y-4">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4f7f70] bg-[#e6f0ec] px-3 py-1 rounded-full">
          {SITE_CONFIG.courseLabel}
        </span>

        <div className="space-y-1.5">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#2f3437]">
            {SITE_CONFIG.programName}
          </h1>
          <p className="text-sm font-bold tracking-widest text-[#6b9e8e]">
            “{SITE_CONFIG.programTagline}”
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#5c6469]">{SITE_CONFIG.subtitle}</p>

        <blockquote className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a]/70 p-4 text-sm font-medium leading-relaxed text-[#2f3437]">
          “{SITE_CONFIG.coreMessage}”
        </blockquote>

        <div className="pt-1 space-y-2.5">
          <a
            href={buildHashHref('/check-in')}
            className="w-full min-h-13 px-6 rounded-2xl bg-[#6b9e8e] text-white font-bold text-base inline-flex items-center justify-center gap-2 shadow-sm hover:bg-[#4f7f70] transition-colors"
          >
            Bắt đầu (5 bước ngắn)
            <ArrowRight className="w-4.5 h-4.5" />
          </a>

          <a
            href={buildHashHref('/blindbox')}
            className="w-full min-h-11 px-5 rounded-2xl bg-white border border-[#6b9e8e]/35 text-[#4f7f70] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#e6f0ec] transition-colors"
          >
            <Gift className="w-4 h-4" />
            Xé ngay Blind Box thông điệp
          </a>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3" aria-label="Lối tắt nhanh">
        <a
          href={buildHashHref('/handbook')}
          className="soft-card p-4 flex flex-col gap-2 hover:bg-[#e6f0ec]/70 transition-colors"
        >
          <span className="w-9 h-9 rounded-xl bg-[#e6f0ec] text-[#4f7f70] flex items-center justify-center">
            <BookOpen className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Mini Handbook</span>
          <span className="text-xs text-[#5c6469]">Mẹo &amp; 8 thẻ</span>
        </a>

        <a
          href={buildHashHref('/dass-21')}
          className="soft-card p-4 flex flex-col gap-2 hover:bg-[#fdf4df]/70 transition-colors"
        >
          <span className="w-9 h-9 rounded-xl bg-[#fdf4df] text-[#9b6e19] flex items-center justify-center">
            <ShieldCheck className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Tự sàng lọc</span>
          <span className="text-xs text-[#5c6469]">DASS-21 bảo mật</span>
        </a>

        <a
          href={buildHashHref('/handbook', 'support')}
          className="soft-card p-4 flex flex-col gap-2 hover:bg-[#fbeae7]/70 transition-colors"
        >
          <span className="w-9 h-9 rounded-xl bg-[#fbeae7] text-[#b44b3c] flex items-center justify-center">
            <HeartHandshake className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Kênh hỗ trợ</span>
          <span className="text-xs text-[#5c6469]">Mở lời khi cần</span>
        </a>

        <a
          href={buildHashHref('/qr')}
          className="soft-card p-4 flex flex-col gap-2 hover:bg-[#f2ece2]/80 transition-colors"
        >
          <span className="w-9 h-9 rounded-xl bg-[#f2ece2] text-[#2f3437] flex items-center justify-center">
            <QrCode className="w-4.5 h-4.5" />
          </span>
          <span className="text-sm font-bold text-[#2f3437]">Mã QR chia sẻ</span>
          <span className="text-xs text-[#5c6469]">Dành cho BTC / lớp</span>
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
