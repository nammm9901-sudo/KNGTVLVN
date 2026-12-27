import type { WeatherId } from '../data/workshopContent';

export interface JourneyState {
  weather: WeatherId | null;
  pickedQuiz: string[];
  checkedReactions: number[];
  selectedStones: string[];
  droppedStone: string | null;
  openedCardIds: number[];
  openedBoxNumber: number | null;
  promiseText: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const STORAGE_KEY = 'study_and_mind_journey_v1';

export const DEFAULT_JOURNEY_STATE: JourneyState = {
  weather: null,
  pickedQuiz: [],
  checkedReactions: [],
  selectedStones: [],
  droppedStone: null,
  openedCardIds: [],
  openedBoxNumber: null,
  promiseText: '',
};

function getDefaultStorage(): StorageLike | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export function loadJourneyState(storage: StorageLike | null = getDefaultStorage()): JourneyState {
  if (!storage) return DEFAULT_JOURNEY_STATE;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_JOURNEY_STATE;
    const parsed = JSON.parse(raw) as Partial<JourneyState>;
    return {
      weather: parsed.weather ?? null,
      pickedQuiz: Array.isArray(parsed.pickedQuiz)
        ? parsed.pickedQuiz.filter((v): v is string => typeof v === 'string')
        : [],
      checkedReactions: Array.isArray(parsed.checkedReactions)
        ? parsed.checkedReactions.filter((v): v is number => typeof v === 'number')
        : [],
      selectedStones: Array.isArray(parsed.selectedStones) ? parsed.selectedStones : [],
      droppedStone: typeof parsed.droppedStone === 'string' ? parsed.droppedStone : null,
      openedCardIds: Array.isArray(parsed.openedCardIds) ? parsed.openedCardIds.slice(0, 1) : [],
      openedBoxNumber:
        typeof parsed.openedBoxNumber === 'number' &&
        parsed.openedBoxNumber >= 1 &&
        parsed.openedBoxNumber <= 8
          ? parsed.openedBoxNumber
          : null,
      promiseText: typeof parsed.promiseText === 'string' ? parsed.promiseText : '',
    };
  } catch {
    return DEFAULT_JOURNEY_STATE;
  }
}

export function saveJourneyState(
  state: JourneyState,
  storage: StorageLike | null = getDefaultStorage(),
): void {
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Safari private mode or full quota should never break the journey.
  }
}

export function clearJourneyState(storage: StorageLike | null = getDefaultStorage()): void {
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors gracefully.
  }
}
