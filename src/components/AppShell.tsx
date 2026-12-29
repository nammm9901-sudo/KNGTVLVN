import type { ReactNode } from 'react';
import { ArrowLeft, HeartHandshake, Home } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { buildHashHref, type RoutePath } from '../lib/hashRoute';

export const JOURNEY_STEPS: { path: RoutePath; label: string }[] = [
  { path: '/check-in', label: 'Thời tiết' },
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
      <header className="no-print sticky top-0 z-20 app-header">
        <div
          className={`${wide ? 'max-w-3xl' : 'max-w-md'} mx-auto px-4 h-14 flex items-center justify-between gap-2`}
        >
          <a
            href={buildHashHref('/')}
            className="btn-tactile inline-flex items-center gap-2.5 text-sm font-extrabold tracking-[-0.015em] text-[#2f3437] hover:text-[#4f7f70] whitespace-nowrap"
          >
            <span className="w-7.5 h-7.5 rounded-full bg-[#e6f0ec] ring-1 ring-inset ring-[#6b9e8e]/20 flex items-center justify-center text-[#4f7f70]">
              {currentPath === '/' ? (
                <Home className="w-3.5 h-3.5" />
              ) : (
                <ArrowLeft className="w-3.5 h-3.5" />
              )}
            </span>
            <span>{SITE_CONFIG.programName}</span>
          </a>

          {isJourneyStep && (
            <span className="soft-pill text-xs font-bold tabular-nums text-[#4f7f70] bg-[#e6f0ec] ring-1 ring-inset ring-[#6b9e8e]/20 px-2.5 py-1 rounded-full whitespace-nowrap">
              Bước {stepIndex + 1}/{JOURNEY_STEPS.length}
            </span>
          )}

          <a
            href={buildHashHref('/handbook', 'support')}
            aria-label="Kênh hỗ trợ tâm lý"
            title="Kênh hỗ trợ"
            className="btn-tactile w-9 h-9 rounded-full flex items-center justify-center text-[#4f7f70] hover:bg-[#e6f0ec]"
          >
            <HeartHandshake className="w-4.5 h-4.5" />
          </a>
        </div>

        {isJourneyStep && (
          <div className="h-1 bg-[#f2ece2] w-full overflow-hidden">
            <div
              className="progress-track h-full w-full bg-gradient-to-r from-[#6b9e8e] via-[#5f9584] to-[#f4c97a]"
              style={{ transform: `scaleX(${progressPercent / 100})` }}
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
            <a href={buildHashHref('/questions')} className="hover:underline">
              Gửi câu hỏi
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
          className="btn-tactile px-4 min-h-12 rounded-2xl border border-[#2f3437]/12 bg-[#fffdf9] text-sm font-semibold text-[#5c6469] inline-flex items-center justify-center hover:bg-[#f2ece2]"
        >
          ← Trước
        </a>
      )}
      {nextPath && (
        <a
          href={buildHashHref(nextPath)}
          className="btn-primary-sage flex-1 min-h-12 px-5 rounded-2xl text-white text-sm font-bold inline-flex items-center justify-center"
        >
          {nextLabel}
        </a>
      )}
    </div>
  );
}
