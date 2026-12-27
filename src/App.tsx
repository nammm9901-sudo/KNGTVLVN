import { useEffect, useState } from 'react';
import { AppShell } from './components/AppShell';
import type { WeatherId } from './data/workshopContent';
import { useHashRoute } from './lib/hashRoute';
import {
  clearJourneyState,
  DEFAULT_JOURNEY_STATE,
  loadJourneyState,
  saveJourneyState,
  type JourneyState,
} from './lib/storage';
import { sendVoteChanges } from './lib/votesClient';
import type { VoteChange } from './lib/voteSchema';
import { BackpackPage } from './pages/BackpackPage';
import { BlindBoxPage } from './pages/BlindBoxPage';
import { CheckInPage } from './pages/CheckInPage';
import { Dass21Page } from './pages/Dass21Page';
import { HandbookPage } from './pages/HandbookPage';
import { HomePage } from './pages/HomePage';
import { MasksPage } from './pages/MasksPage';
import { PromisePage } from './pages/PromisePage';
import { StatsPage } from './pages/StatsPage';

export function App() {
  const { path } = useHashRoute();
  const [journey, setJourney] = useState<JourneyState>(() => loadJourneyState());

  useEffect(() => {
    saveJourneyState(journey);
  }, [journey]);

  const hasProgress =
    journey.weather !== null ||
    journey.pickedQuiz.length > 0 ||
    journey.checkedReactions.length > 0 ||
    journey.selectedStones.length > 0 ||
    journey.openedCardIds.length > 0 ||
    journey.promiseText.trim().length > 0;

  function handleSelectWeather(weather: WeatherId) {
    if (journey.weather === weather) return;
    const changes: VoteChange[] = [];
    if (journey.weather) {
      changes.push({ category: 'weather', option: journey.weather, delta: -1 });
    }
    changes.push({ category: 'weather', option: weather, delta: 1 });
    sendVoteChanges(changes);
    setJourney((prev) => ({ ...prev, weather }));
  }

  function handleToggleQuiz(id: string) {
    const exists = journey.pickedQuiz.includes(id);
    sendVoteChanges([{ category: 'quiz', option: id, delta: exists ? -1 : 1 }]);
    setJourney((prev) => ({
      ...prev,
      pickedQuiz: exists
        ? prev.pickedQuiz.filter((item) => item !== id)
        : [...prev.pickedQuiz, id],
    }));
  }

  function handleToggleReaction(idx: number) {
    const exists = journey.checkedReactions.includes(idx);
    sendVoteChanges([{ category: 'reactions', option: `r${idx}`, delta: exists ? -1 : 1 }]);
    setJourney((prev) => ({
      ...prev,
      checkedReactions: exists
        ? prev.checkedReactions.filter((item) => item !== idx)
        : [...prev.checkedReactions, idx],
    }));
  }

  function handleToggleStone(id: string) {
    const exists = journey.selectedStones.includes(id);
    const nextStones = exists
      ? journey.selectedStones.filter((item) => item !== id)
      : [...journey.selectedStones, id];
    const changes: VoteChange[] = [{ category: 'stones', option: id, delta: exists ? -1 : 1 }];
    const shouldClearDropped = journey.droppedStone === id && !nextStones.includes(id);
    if (shouldClearDropped) {
      changes.push({ category: 'dropped_stone', option: id, delta: -1 });
    }
    sendVoteChanges(changes);
    setJourney((prev) => {
      const selectedStones = prev.selectedStones.includes(id)
        ? prev.selectedStones.filter((item) => item !== id)
        : [...prev.selectedStones, id];
      const droppedStone =
        prev.droppedStone && selectedStones.includes(prev.droppedStone)
          ? prev.droppedStone
          : null;
      return { ...prev, selectedStones, droppedStone };
    });
  }

  function handleDropStone(id: string) {
    const nextDropped = journey.droppedStone === id ? null : id;
    const changes: VoteChange[] = [];
    if (journey.droppedStone) {
      changes.push({ category: 'dropped_stone', option: journey.droppedStone, delta: -1 });
    }
    if (nextDropped) {
      changes.push({ category: 'dropped_stone', option: nextDropped, delta: 1 });
    }
    sendVoteChanges(changes);
    setJourney((prev) => ({ ...prev, droppedStone: nextDropped }));
  }

  function handleOpenCard(boxNumber: number, cardId: number) {
    if (journey.openedCardIds.length > 0) return;
    const code = String(cardId).padStart(2, '0');
    sendVoteChanges([{ category: 'blindbox', option: `card_${code}`, delta: 1 }]);
    setJourney((prev) =>
      prev.openedCardIds.length > 0
        ? prev
        : { ...prev, openedCardIds: [cardId], openedBoxNumber: boxNumber },
    );
  }

  function handleChangePromise(promiseText: string) {
    setJourney((prev) => ({ ...prev, promiseText }));
  }

  function handleResetJourney() {
    clearJourneyState();
    setJourney(DEFAULT_JOURNEY_STATE);
  }

  const isWide = path === '/handbook' || path === '/stats';

  let content;
  switch (path) {
    case '/check-in':
      content = <CheckInPage weather={journey.weather} onSelectWeather={handleSelectWeather} />;
      break;
    case '/masks':
      content = (
        <MasksPage
          pickedQuiz={journey.pickedQuiz}
          checkedReactions={journey.checkedReactions}
          onToggleQuiz={handleToggleQuiz}
          onToggleReaction={handleToggleReaction}
        />
      );
      break;
    case '/backpack':
      content = (
        <BackpackPage
          selectedStones={journey.selectedStones}
          droppedStone={journey.droppedStone}
          onToggleStone={handleToggleStone}
          onDropStone={handleDropStone}
        />
      );
      break;
    case '/blindbox':
      content = (
        <BlindBoxPage
          openedCardIds={journey.openedCardIds}
          openedBoxNumber={journey.openedBoxNumber}
          onOpenCard={handleOpenCard}
        />
      );
      break;
    case '/promise':
      content = (
        <PromisePage promiseText={journey.promiseText} onChangePromise={handleChangePromise} />
      );
      break;
    case '/dass-21':
      content = <Dass21Page />;
      break;
    case '/handbook':
      content = <HandbookPage openedCardId={journey.openedCardIds[0] ?? null} />;
      break;
    case '/stats':
      content = <StatsPage />;
      break;
    default:
      content = <HomePage hasProgress={hasProgress} onResetJourney={handleResetJourney} />;
  }

  return (
    <AppShell currentPath={path} wide={isWide}>
      {content}
    </AppShell>
  );
}
export default App;
