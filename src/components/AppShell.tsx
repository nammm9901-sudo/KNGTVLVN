import type { ReactNode } from 'react';
import { ArrowLeft, HeartHandshake, Home, QrCode } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildHashHref, type RoutePath } from '../lib/hashRoute';

export const JOURNEY_STEPS: { path: RoutePath; label: string }[] = [
  { path: '/check-in', label: 'Thời tiết' },
  { path: '/masks', label: '3 Mặt nạ' },
  { path: '/backpack', label: 'Balo áp lực' },
  { path: '/blindbox', label: 'Blind Box' },
  { path: '/promise', label: 'Lời hứa nhỏ' },
];

interface AppShellProps {
  currentPath: RoutePath;
  children: ReactNode;
  wide?: boolean;
}

export function AppShell({ currentPath, children, wide = false }: AppShellProps) {
  const stepIndex = JOURNEY_STEPS.findIndex((s) => s.path === currentPath);
  const isJourneyStep = stepIndex !== -1;
  const progressPercent = isJourneyStep ? ((stepIndex + 1) / JOURNEY_STEPS.length) * 100 : 0;

  return (
    <div className="min-h-dvh flex flex-col">
      <header className="no-print sticky top-0 z-20 backdrop-blur-md bg-[#faf7f2]/88 border-b border-[#2f3437]/6">
        <div
          className={`${wide ? 'max-w-3xl' : 'max-w-md'} mx-auto px-4 h-14 flex items-center justify-between gap-2`}
        >
          <a
            href={buildHashHref('/')}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#2f3437] hover:text-[#4f7f70] transition-colors whitespace-nowrap"
          >
            <span className="w-7 h-7 rounded-full bg-[#e6f0ec] flex items-center justify-center text-[#4f7f70]">
              {currentPath === '/' ? (
                <Home className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
            </span>
            <span>{SITE_CONFIG.programName}</span>
          </a>

          {isJourneyStep && (
            <span className="text-xs font-semibold text-[#4f7f70] bg-[#e6f0ec] px-2.5 py-1 rounded-full whitespace-nowrap">
              Bước {stepIndex + 1}/{JOURNEY_STEPS.length}
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <a
              href={buildHashHref('/handbook', 'support')}
              aria-label="Kênh hỗ trợ tâm lý"
              title="Kênh hỗ trợ"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#4f7f70] hover:bg-[#e6f0ec] transition-colors"
            >
              <HeartHandshake className="w-4.5 h-4.5" />
            </a>
            <a
              href={buildHashHref('/qr')}
              aria-label="Mã QR truy cập"
              title="Mã QR"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#5c6469] hover:bg-[#f2ece2] transition-colors"
            >
              <QrCode className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {isJourneyStep && (
          <div className="h-1 bg-[#f2ece2] w-full">
            <div
              className="h-full bg-[#6b9e8e] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </header>

      <main
        className={`flex-1 ${wide ? 'max-w-3xl' : 'max-w-md'} w-full mx-auto px-4 pt-5 pb-10`}
      >
        {children}
      </main>

      <footer className="no-print pb-6 pt-2 px-4">
        <div
          className={`${wide ? 'max-w-3xl' : 'max-w-md'} mx-auto text-center space-y-2 border-t border-[#2f3437]/6 pt-4`}
        >
          <p className="text-[11px] leading-relaxed text-[#5c6469]">
            {SITE_CONFIG.disclaimerShort}
          </p>
          <div className="flex items-center justify-center gap-4 text-xs font-medium text-[#4f7f70]">
            <a href={buildHashHref('/handbook', 'support')} className="hover:underline">
              Kênh hỗ trợ
            </a>
            <a href={buildHashHref('/dass-21')} className="hover:underline">
              Sàng lọc DASS-21
            </a>
            <a href={buildHashHref('/handbook')} className="hover:underline">
              Mini Handbook
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

interface StepActionsProps {
  prevPath?: RoutePath;
  nextPath?: RoutePath;
  nextLabel?: string;
}

export function StepActions({ prevPath, nextPath, nextLabel = 'Tiếp tục →' }: StepActionsProps) {
  return (
    <div className="flex items-center gap-2.5 pt-4">
      {prevPath && (
        <a
          href={buildHashHref(prevPath)}
          className="px-4 min-h-12 rounded-2xl border border-[#2f3437]/12 bg-white/80 text-sm font-semibold text-[#5c6469] inline-flex items-center justify-center hover:bg-[#f2ece2] transition-colors"
        >
          ← Trước
        </a>
      )}
      {nextPath && (
        <a
          href={buildHashHref(nextPath)}
          className="flex-1 min-h-12 px-5 rounded-2xl bg-[#6b9e8e] text-white text-sm font-bold inline-flex items-center justify-center shadow-sm hover:bg-[#4f7f70] transition-colors"
        >
          {nextLabel}
        </a>
      )}
    </div>
  );
}
