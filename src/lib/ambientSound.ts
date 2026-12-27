/**
 * Âm thanh nền ambient tổng hợp nhẹ bằng Web Audio API (tắt mặc định)
 * để không cần bundle file MP3 nặng khi sinh viên quét QR qua 4G.
 */
class AmbientPadController {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];

  start(): boolean {
    if (this.ctx) return true;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, ctx.currentTime);

    masterGain.connect(filter);
    filter.connect(ctx.destination);

    // Hợp âm Cmaj7 dịu nhẹ, không gây giật mình
    const frequencies = [130.81, 164.81, 196.0, 246.94];
    const oscillators = frequencies.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 4, ctx.currentTime);
      osc.connect(masterGain);
      osc.start();
      return osc;
    });

    this.ctx = ctx;
    this.gainNode = masterGain;
    this.oscillators = oscillators;
    return true;
  }

  stop(): void {
    const ctx = this.ctx;
    const gain = this.gainNode;
    const oscs = this.oscillators;
    this.ctx = null;
    this.gainNode = null;
    this.oscillators = [];

    if (!ctx || !gain) return;
    try {
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      setTimeout(() => {
        oscs.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // Oscillator may already be stopped
          }
        });
        ctx.close().catch(() => {});
      }, 500);
    } catch {
      ctx.close().catch(() => {});
    }
  }
}

export const ambientPad = new AmbientPadController();
