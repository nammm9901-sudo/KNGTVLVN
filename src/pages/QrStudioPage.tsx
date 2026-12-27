import { useMemo, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { QrCodeBox } from '../components/QrCodeBox';
import { hasPlaceholderSupportChannels, SITE_CONFIG } from '../config/site';
import { DASS21_METADATA } from '../data/dass21';
import { buildHashHref, type RoutePath } from '../lib/hashRoute';

interface QrTarget {
  id: string;
  label: string;
  timing: string;
  path: RoutePath;
  anchor?: string;
}

const QR_TARGETS: QrTarget[] = [
  { id: 'home', label: 'Trang chủ (5 bước ngắn)', timing: 'Đầu & cuối buổi', path: '/' },
  { id: 'dass21', label: 'Tự sàng lọc DASS-21', timing: 'HĐ 3 (phút 8–17)', path: '/dass-21' },
  { id: 'blindbox', label: 'Blind Box (1 túi mù)', timing: 'HĐ 6B (phút 29–32)', path: '/blindbox' },
  {
    id: 'handbook',
    label: 'Handbook & Kênh hỗ trợ',
    timing: 'HĐ 4 & HĐ 7',
    path: '/handbook',
    anchor: 'support',
  },
];

function getDefaultBaseUrl(): string {
  if (typeof window === 'undefined') return 'https://your-site.vercel.app/';
  return `${window.location.origin}${window.location.pathname}`;
}

export function QrStudioPage() {
  const [selectedId, setSelectedId] = useState<string>('home');
  const [baseUrl, setBaseUrl] = useState<string>(getDefaultBaseUrl);

  const selected = QR_TARGETS.find((item) => item.id === selectedId) ?? QR_TARGETS[0];

  const isLocalhost = useMemo(
    () => /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])/i.test(baseUrl.trim()),
    [baseUrl],
  );

  const targetUrl = useMemo(() => {
    const cleanBase = baseUrl.trim().split('#')[0] || getDefaultBaseUrl();
    return `${cleanBase}${buildHashHref(selected.path, selected.anchor)}`;
  }, [baseUrl, selected]);

  const showLaunchWarning = hasPlaceholderSupportChannels() || !DASS21_METADATA.verified || isLocalhost;

  return (
    <div className="space-y-5">
      <div className="space-y-1 text-center">
        <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
          Dành cho BTC / Trình chiếu
        </p>
        <h1 className="text-2xl font-extrabold text-[#2f3437]">Mã QR truy cập trực tiếp</h1>
        <p className="text-sm text-[#5c6469]">
          Sinh viên dùng camera điện thoại hoặc Zalo quét để mở ngay.
        </p>
      </div>

      {showLaunchWarning && (
        <div className="rounded-2xl bg-[#fdf4df] border border-[#f4c97a] p-4 space-y-1.5 text-xs text-[#7c5811]">
          <p className="font-bold flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            Checklist trước khi chiếu QR công khai:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            {isLocalhost && (
              <li>
                Đang dùng địa chỉ <strong>localhost</strong> — hãy deploy web (Vercel / Netlify / GitHub Pages) và dán URL HTTPS công khai vào ô bên dưới để điện thoại ngoài mạng quét được.
              </li>
            )}
            {hasPlaceholderSupportChannels() && (
              <li>
                Cập nhật thông tin thật của Phòng Tham vấn, bệnh viện &amp; hotline trong{' '}
                <code>src/config/site.ts</code>.
              </li>
            )}
            {!DASS21_METADATA.verified && (
              <li>
                Đối chiếu bản dịch tiếng Việt DASS-21 chuẩn trong <code>src/data/dass21.ts</code>{' '}
                (hoặc điền link Google Form dự phòng).
              </li>
            )}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {QR_TARGETS.map((target) => {
          const active = target.id === selectedId;
          return (
            <button
              key={target.id}
              type="button"
              onClick={() => setSelectedId(target.id)}
              className={`rounded-2xl p-3 text-left border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#2f3437] border-[#2f3437] text-white'
                  : 'bg-white border-[#2f3437]/10 text-[#2f3437] hover:bg-[#e6f0ec]'
              }`}
            >
              <p className="text-xs font-bold leading-snug">{target.label}</p>
              <p className={`text-[10px] mt-1 ${active ? 'text-[#f4c97a]' : 'text-[#5c6469]'}`}>
                {target.timing}
              </p>
            </button>
          );
        })}
      </div>

      <section className="soft-card p-6 flex flex-col items-center gap-4">
        <div className="text-center space-y-0.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#6b9e8e]">
            {SITE_CONFIG.programName} · {SITE_CONFIG.programTagline}
          </p>
          <h2 className="text-lg font-extrabold text-[#2f3437]">{selected.label}</h2>
        </div>

        <QrCodeBox
          url={targetUrl}
          label={selected.label}
          size={280}
          filename={`study-and-mind-qr-${selected.id}.png`}
        />

        <div className="w-full max-w-md pt-2 space-y-1.5 no-print">
          <label htmlFor="qr-base-url" className="block text-xs font-semibold text-[#5c6469]">
            URL gốc sau khi deploy online (HTTPS)
          </label>
          <input
            id="qr-base-url"
            type="url"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://ten-web-cua-ban.vercel.app/"
            className="w-full min-h-11 px-3.5 rounded-xl bg-[#faf7f2] border border-[#2f3437]/15 text-xs text-[#2f3437]"
          />
        </div>
      </section>
    </div>
  );
}
