import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Check, Copy, Download } from 'lucide-react';

interface QrCodeBoxProps {
  url: string;
  label: string;
  size?: number;
  filename?: string;
}

export function QrCodeBox({ url, label, size = 260, filename = 'study-and-mind-qr.png' }: QrCodeBoxProps) {
  const [dataUrl, setDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: Math.max(size * 2, 512),
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#2F3437',
        light: '#FFFFFF',
      },
    })
      .then((generated) => {
        if (active) setDataUrl(generated);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [url, size]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        className="rounded-3xl bg-white p-4 shadow-sm border border-[#2f3437]/10"
        style={{ width: size + 32, maxWidth: '100%' }}
      >
        {dataUrl ? (
          <img
            src={dataUrl}
            alt={`Mã QR truy cập ${label}`}
            className="w-full h-auto rounded-xl block"
          />
        ) : (
          <div className="aspect-square w-full rounded-xl bg-[#faf7f2] flex items-center justify-center text-sm text-[#5c6469]">
            Đang tạo mã QR…
          </div>
        )}
      </div>

      <p className="text-xs text-[#5c6469] break-all text-center max-w-sm px-2 select-all">{url}</p>

      <div className="flex flex-wrap items-center justify-center gap-2 no-print">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white border border-[#2f3437]/12 text-sm font-medium text-[#2f3437] hover:bg-[#e6f0ec] transition-colors cursor-pointer"
        >
          {copied ? <Check className="w-4 h-4 text-[#4f7f70]" /> : <Copy className="w-4 h-4" />}
          {copied ? 'Đã sao chép link' : 'Sao chép link'}
        </button>

        {dataUrl && (
          <a
            href={dataUrl}
            download={filename}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#6b9e8e] text-white text-sm font-semibold hover:bg-[#4f7f70] transition-colors"
          >
            <Download className="w-4 h-4" />
            Tải ảnh QR
          </a>
        )}
      </div>
    </div>
  );
}
