import { BLIND_BOX_CARDS, WEATHER_OPTIONS } from '../data/workshopContent';

export type VoteCategory = 'weather' | 'blindbox';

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

export interface ResetVotesResponse {
  ok: boolean;
  configured?: boolean;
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
    id: 'blindbox',
    title: 'Lượt mở từng thông điệp Blind Box',
    description: `Số lần ${BLIND_BOX_CARDS.length} thông điệp được bốc ngẫu nhiên`,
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
