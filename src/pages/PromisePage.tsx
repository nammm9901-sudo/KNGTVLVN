import { BookOpen, Download, HeartHandshake, QrCode } from 'lucide-react';
import { StepActions } from '../components/AppShell';
import { CLOSING_MESSAGE, PROMISE_SUGGESTIONS } from '../data/workshopContent';
import { exportPromiseCardPng } from '../lib/cardExport';
import { buildHashHref } from '../lib/hashRoute';

interface PromisePageProps {
  promiseText: string;
  onChangePromise: (value: string) => void;
}

export function PromisePage({ promiseText, onChangePromise }: PromisePageProps) {
  const previewText = promiseText.trim() || '________';

  return (
    <div className="space-y-4">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Lời Hứa Nhỏ Ngày Mai
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">Một điều tử tế cho tối nay</h1>
        <p className="text-sm text-[#5c6469]">Chọn nhanh hoặc tự viết lời hứa của bạn.</p>
      </div>

      <section className="soft-card p-5 space-y-4">
        <label htmlFor="promise-input" className="sr-only">
          Lời hứa nhỏ tối nay của bạn
        </label>
        <div className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a]/80 p-4 text-center space-y-2">
          <p className="text-base font-bold leading-relaxed text-[#2f3437]">
            “Tối nay, mình sẽ cho phép bản thân{' '}
            <span className="underline decoration-[#6b9e8e] decoration-2 underline-offset-4 text-[#4f7f70]">
              {previewText}
            </span>{' '}
            mà không thấy tội lỗi.”
          </p>
        </div>

        <input
          id="promise-input"
          type="text"
          value={promiseText}
          maxLength={80}
          onChange={(e) => onChangePromise(e.target.value)}
          placeholder="Gõ hành động nhỏ của bạn…"
          className="w-full min-h-12 px-4 rounded-2xl bg-white border border-[#2f3437]/15 text-sm text-[#2f3437] placeholder:text-[#8c9296]"
        />

        <div className="flex flex-wrap gap-1.5">
          {PROMISE_SUGGESTIONS.map((suggestion) => {
            const active = promiseText === suggestion;
            return (
              <button
                key={suggestion}
                type="button"
                onClick={() => onChangePromise(suggestion)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#6b9e8e] border-[#6b9e8e] text-white'
                    : 'bg-[#faf7f2] border-[#2f3437]/10 text-[#5c6469] hover:bg-[#e6f0ec]'
                }`}
              >
                {suggestion}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void exportPromiseCardPng(promiseText)}
          className="w-full min-h-12 px-5 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#4f7f70] transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Lưu thẻ Lời Hứa (PNG)
        </button>
      </section>

      <section className="soft-card p-5 space-y-3 text-center">
        <p className="text-sm leading-relaxed text-[#2f3437]">{CLOSING_MESSAGE}</p>
        <div className="grid grid-cols-1 gap-2 pt-1">
          <a
            href={buildHashHref('/handbook')}
            className="min-h-11 px-4 rounded-2xl bg-[#e6f0ec] text-[#285e42] text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-[#d7e8e1] transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            Mở Mini Handbook &amp; trọn bộ 8 thẻ
          </a>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={buildHashHref('/handbook', 'support')}
              className="min-h-11 px-3 rounded-2xl bg-[#fbeae7] text-[#8c2d23] text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <HeartHandshake className="w-4 h-4" />
              Kênh hỗ trợ
            </a>
            <a
              href={buildHashHref('/qr')}
              className="min-h-11 px-3 rounded-2xl bg-white border border-[#2f3437]/12 text-[#2f3437] text-xs font-bold inline-flex items-center justify-center gap-1.5"
            >
              <QrCode className="w-4 h-4" />
              Chia sẻ QR
            </a>
          </div>
        </div>
      </section>

      <StepActions prevPath="/blindbox" nextPath="/" nextLabel="Về trang chủ" />
    </div>
  );
}
