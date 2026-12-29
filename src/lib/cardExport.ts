import { SITE_CONFIG } from '../config/site';
import type { BlindBoxCard } from '../data/workshopContent';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function triggerDownload(canvas: HTMLCanvasElement, filename: string) {
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
}

function paintCardBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  accent: string,
) {
  ctx.fillStyle = '#FAF7F2';
  ctx.fillRect(0, 0, width, height);

  const warmGlow = ctx.createRadialGradient(
    width * 0.85,
    height * 0.14,
    20,
    width * 0.85,
    height * 0.14,
    width * 0.65,
  );
  warmGlow.addColorStop(0, 'rgba(244, 201, 122, 0.36)');
  warmGlow.addColorStop(1, 'rgba(244, 201, 122, 0)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(0, 0, width, height);

  const sageGlow = ctx.createRadialGradient(
    width * 0.14,
    height * 0.86,
    20,
    width * 0.14,
    height * 0.86,
    width * 0.65,
  );
  sageGlow.addColorStop(0, `${accent}33`);
  sageGlow.addColorStop(1, `${accent}00`);
  ctx.fillStyle = sageGlow;
  ctx.fillRect(0, 0, width, height);

  drawRoundedRect(ctx, 64, 64, width - 128, height - 128, 48);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = `${accent}55`;
  ctx.stroke();
}

export async function exportBlindBoxCardPng(card: BlindBoxCard): Promise<void> {
  if (document.fonts?.ready) await document.fonts.ready;
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  paintCardBackground(ctx, width, height, card.accent);

  ctx.textAlign = 'center';
  ctx.fillStyle = card.accent;
  ctx.font = '700 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(`${SITE_CONFIG.programName} · ${SITE_CONFIG.programTagline}`, width / 2, 185);

  drawRoundedRect(ctx, width / 2 - 120, 236, 240, 62, 31);
  ctx.fillStyle = `${card.accent}22`;
  ctx.fill();
  ctx.fillStyle = '#2F3437';
  ctx.font = '700 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(`THẺ #${card.code}`, width / 2, 277);

  ctx.fillStyle = '#2F3437';
  ctx.font = '800 50px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(card.title, width / 2, 410);

  ctx.fillStyle = card.accent;
  ctx.font = '700 120px Georgia, serif';
  ctx.fillText('“', width / 2, 560);

  ctx.fillStyle = '#2F3437';
  ctx.font = '600 44px "Be Vietnam Pro", system-ui, sans-serif';
  const lines = wrapLines(ctx, card.message, 780);
  const lineHeight = 68;
  const startY = 640;
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight);
  });

  ctx.strokeStyle = 'rgba(47, 52, 55, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(220, height - 220);
  ctx.lineTo(width - 220, height - 220);
  ctx.stroke();

  ctx.fillStyle = '#5C6469';
  ctx.font = '500 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('Lưu lại để nhắc mình dịu dàng hơn mỗi ngày', width / 2, height - 155);

  triggerDownload(canvas, `ap-luc-hoc-tap-the-${card.code}.png`);
}

export async function exportPromiseCardPng(promiseText: string): Promise<void> {
  if (document.fonts?.ready) await document.fonts.ready;
  const cleanText = promiseText.trim() || 'nghỉ ngơi thật thoải mái';
  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  paintCardBackground(ctx, width, height, '#6B9E8E');

  ctx.textAlign = 'center';
  ctx.fillStyle = '#6B9E8E';
  ctx.font = '700 28px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText(`${SITE_CONFIG.programName} · ${SITE_CONFIG.programTagline}`, width / 2, 185);

  ctx.fillStyle = '#2F3437';
  ctx.font = '800 46px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('Lời Hứa Nhỏ Cho Ngày Mai', width / 2, 310);

  const sentence = `“Tối nay, mình sẽ cho phép bản thân ${cleanText} mà không thấy tội lỗi.”`;
  ctx.fillStyle = '#2F3437';
  ctx.font = '600 44px "Be Vietnam Pro", system-ui, sans-serif';
  const lines = wrapLines(ctx, sentence, 780);
  const lineHeight = 70;
  const blockHeight = lines.length * lineHeight;
  const startY = (height - blockHeight) / 2 + 40;
  lines.forEach((line, idx) => {
    ctx.fillText(line, width / 2, startY + idx * lineHeight);
  });

  ctx.fillStyle = '#5C6469';
  ctx.font = '500 26px "Be Vietnam Pro", system-ui, sans-serif';
  ctx.fillText('Bạn xứng đáng được lắng nghe, nghỉ ngơi và chăm sóc.', width / 2, height - 155);

  triggerDownload(canvas, 'ap-luc-hoc-tap-loi-hua-nho.png');
}
