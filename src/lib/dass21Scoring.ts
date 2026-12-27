import { DASS21_ITEMS, type Dass21Subscale, type Dass21Value } from '../data/dass21';

export type SeverityLevel =
  | 'normal'
  | 'mild'
  | 'moderate'
  | 'severe'
  | 'extremely_severe';

export interface SeverityBand {
  level: SeverityLevel;
  emoji: string;
  label: string;
  meaning: string;
  badgeClass: string;
  barClass: string;
}

export interface SubscaleResult {
  subscale: Dass21Subscale;
  label: string;
  rawScore: number;
  score: number;
  band: SeverityBand;
}

export interface Dass21Result {
  D: SubscaleResult;
  A: SubscaleResult;
  S: SubscaleResult;
}

const BANDS: Record<SeverityLevel, SeverityBand> = {
  normal: {
    level: 'normal',
    emoji: '🟢',
    label: 'Bình thường',
    meaning:
      'Chưa ghi nhận biểu hiện đáng kể theo ngưỡng sàng lọc; tiếp tục duy trì thói quen chăm sóc bản thân.',
    badgeClass: 'bg-[#e6f3ec] text-[#285e42] border-[#9fd0b4]',
    barClass: 'bg-[#4f9a71]',
  },
  mild: {
    level: 'mild',
    emoji: '🟡',
    label: 'Nhẹ',
    meaning:
      'Xuất hiện một vài tín hiệu nhỏ cần để ý; nên nghỉ ngơi có chủ đích và điều chỉnh nhịp học.',
    badgeClass: 'bg-[#fdf4df] text-[#7c5811] border-[#f4c97a]',
    barClass: 'bg-[#e2b048]',
  },
  moderate: {
    level: 'moderate',
    emoji: '🟠',
    label: 'Vừa',
    meaning:
      'Biểu hiện đã rõ hơn; cần chủ động theo dõi, giảm tải áp lực và chia sẻ với người đáng tin cậy.',
    badgeClass: 'bg-[#fdeee3] text-[#8d4517] border-[#f2b385]',
    barClass: 'bg-[#e08245]',
  },
  severe: {
    level: 'severe',
    emoji: '🔴',
    label: 'Nặng',
    meaning:
      'Biểu hiện đáng kể; nên cân nhắc tìm kiếm hỗ trợ chuyên môn từ phòng tham vấn hoặc chuyên gia tâm lý.',
    badgeClass: 'bg-[#fbeae7] text-[#8c2d23] border-[#e69f96]',
    barClass: 'bg-[#d45749]',
  },
  extremely_severe: {
    level: 'extremely_severe',
    emoji: '🚨',
    label: 'Rất nặng',
    meaning:
      'Tín hiệu đang ở mức cao; cần được quan tâm và đánh giá chuyên môn sớm tại cơ sở y tế/tâm lý uy tín.',
    badgeClass: 'bg-[#f8dfdc] text-[#721f18] border-[#d6756a]',
    barClass: 'bg-[#b33227]',
  },
};

const SUBSCALE_LABELS: Record<Dass21Subscale, string> = {
  D: 'Trầm cảm',
  A: 'Lo âu',
  S: 'Stress',
};

// Ngưỡng chuẩn Lovibond & Lovibond (1995) sau khi nhân 2 điểm thô từng nhóm.
const CUTOFFS: Record<Dass21Subscale, { normal: number; mild: number; moderate: number; severe: number }> = {
  D: { normal: 9, mild: 13, moderate: 20, severe: 27 },
  A: { normal: 7, mild: 9, moderate: 14, severe: 19 },
  S: { normal: 14, mild: 18, moderate: 25, severe: 33 },
};

export function classifySubscale(subscale: Dass21Subscale, multipliedScore: number): SeverityBand {
  const c = CUTOFFS[subscale];
  if (multipliedScore <= c.normal) return BANDS.normal;
  if (multipliedScore <= c.mild) return BANDS.mild;
  if (multipliedScore <= c.moderate) return BANDS.moderate;
  if (multipliedScore <= c.severe) return BANDS.severe;
  return BANDS.extremely_severe;
}

export function findMissingItemIds(answers: Partial<Record<number, Dass21Value>>): number[] {
  return DASS21_ITEMS.filter((item) => answers[item.id] === undefined).map((item) => item.id);
}

export function calculateDass21(answers: Partial<Record<number, Dass21Value>>): Dass21Result {
  const missing = findMissingItemIds(answers);
  if (missing.length > 0) {
    throw new Error(`Bạn còn ${missing.length} câu chưa chọn (${missing.join(', ')}).`);
  }

  const raw: Record<Dass21Subscale, number> = { D: 0, A: 0, S: 0 };
  for (const item of DASS21_ITEMS) {
    raw[item.subscale] += answers[item.id] as number;
  }

  const build = (subscale: Dass21Subscale): SubscaleResult => {
    const score = raw[subscale] * 2;
    return {
      subscale,
      label: SUBSCALE_LABELS[subscale],
      rawScore: raw[subscale],
      score,
      band: classifySubscale(subscale, score),
    };
  };

  return {
    S: build('S'),
    A: build('A'),
    D: build('D'),
  };
}

export function shouldShowUrgentSupport(result: Dass21Result): boolean {
  return [result.D, result.A, result.S].some(
    (entry) => entry.band.level === 'severe' || entry.band.level === 'extremely_severe',
  );
}
