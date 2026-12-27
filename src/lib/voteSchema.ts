import {
  BLIND_BOX_CARDS,
  MINI_QUIZ,
  PRESSURE_STONES,
  QUICK_REACTIONS,
  WEATHER_OPTIONS,
} from '../data/workshopContent';

export type VoteCategory =
  | 'weather'
  | 'stones'
  | 'dropped_stone'
  | 'quiz'
  | 'reactions'
  | 'blindbox';

export interface VoteOptionMeta {
  key: string;
  label: string;
}

export interface VoteCategoryMeta {
  id: VoteCategory;
  title: string;
  description: string;
  options: VoteOptionMeta[];
}

export interface VoteChange {
  category: VoteCategory;
  option: string;
  delta: 1 | -1;
}

export type VoteCounts = Record<VoteCategory, Record<string, number>>;

export interface VotesApiResponse {
  configured: boolean;
  updatedAt?: string;
  counts?: VoteCounts;
  error?: string;
}

export const VOTE_CATEGORIES: VoteCategoryMeta[] = [
  {
    id: 'weather',
    title: 'Thời tiết nội tâm',
    description: 'Check-in đầu hành trình (chọn 1)',
    options: WEATHER_OPTIONS.map((w) => ({ key: w.id, label: `${w.label} (${w.battery})` })),
  },
  {
    id: 'stones',
    title: 'Cục đá áp lực đang gánh',
    description: 'Chọn nhiều đáp án ở Balo áp lực',
    options: PRESSURE_STONES.map((s) => ({ key: s.id, label: s.label })),
  },
  {
    id: 'dropped_stone',
    title: 'Thứ muốn đặt xuống tối nay',
    description: 'Lựa chọn ưu tiên giảm tải (chọn 1)',
    options: PRESSURE_STONES.map((s) => ({ key: s.id, label: s.label })),
  },
  {
    id: 'quiz',
    title: 'Mini Quiz "Đọc vị tình huống"',
    description: 'Chọn nhiều đáp án A/B/C/D',
    options: MINI_QUIZ.options.map((o) => ({ key: o.id, label: `${o.id}. ${o.label}` })),
  },
  {
    id: 'reactions',
    title: 'Quick Reaction "Nghe quen không?"',
    description: 'Các tình huống sinh viên thấy đồng cảm',
    options: QUICK_REACTIONS.map((text, idx) => ({ key: `r${idx}`, label: text })),
  },
  {
    id: 'blindbox',
    title: 'Lượt mở từng thông điệp Blind Box',
    description: 'Số lần 8 thông điệp được bốc ngẫu nhiên',
    options: BLIND_BOX_CARDS.map((c) => ({
      key: `card_${c.code}`,
      label: `Thẻ ${c.code} · ${c.title}`,
    })),
  },
];

const ALLOWLIST_MAP: Record<VoteCategory, Set<string>> = Object.fromEntries(
  VOTE_CATEGORIES.map((cat) => [cat.id, new Set(cat.options.map((opt) => opt.key))]),
) as Record<VoteCategory, Set<string>>;

export function isValidVoteOption(category: string, option: string): category is VoteCategory {
  if (!(category in ALLOWLIST_MAP)) return false;
  return ALLOWLIST_MAP[category as VoteCategory].has(option);
}

export function createEmptyVoteCounts(): VoteCounts {
  const counts = {} as VoteCounts;
  for (const cat of VOTE_CATEGORIES) {
    counts[cat.id] = {};
    for (const opt of cat.options) {
      counts[cat.id][opt.key] = 0;
    }
  }
  return counts;
}

export function getVoteTotal(counts: VoteCounts, category: VoteCategory): number {
  return Object.values(counts[category] ?? {}).reduce((sum, n) => sum + n, 0);
}
