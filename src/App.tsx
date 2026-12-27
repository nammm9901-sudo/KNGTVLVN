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
import { BackpackPage } from './pages/BackpackPage';
import { BlindBoxPage } from './pages/BlindBoxPage';
import { CheckInPage } from './pages/CheckInPage';
import { Dass21Page } from './pages/Dass21Page';
import { HandbookPage } from './pages/HandbookPage';
import { HomePage } from './pages/HomePage';
import { MasksPage } from './pages/MasksPage';
import { PromisePage } from './pages/PromisePage';

export function App() {
  const { path } = useHashRoute();
  const [journey, setJourney] = useState<JourneyState>(() => loadJourneyState());

  useEffect(() => {
    saveJourneyState(journey);
  }, [journey]);

  const hasProgress =
    journey.weather !== null ||
    journey.selectedStones.length > 0 ||
    journey.openedCardIds.length > 0 ||
    journey.promiseText.trim().length > 0;

  function handleSelectWeather(weather: WeatherId) {
    setJourney((prev) => ({ ...prev, weather }));
  }

  function handleToggleStone(id: string) {
    setJourney((prev) => {
      const exists = prev.selectedStones.includes(id);
      const selectedStones = exists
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
    setJourney((prev) => ({
      ...prev,
      droppedStone: prev.droppedStone === id ? null : id,
    }));
  }

  function handleOpenCard(boxNumber: number, cardId: number) {
    setJourney((prev) => {
      if (prev.openedCardIds.length > 0) return prev;
      return { ...prev, openedCardIds: [cardId], openedBoxNumber: boxNumber };
    });
  }

  function handleChangePromise(promiseText: string) {
    setJourney((prev) => ({ ...prev, promiseText }));
  }

  function handleResetJourney() {
    clearJourneyState();
    setJourney(DEFAULT_JOURNEY_STATE);
  }

  const isWide = path === '/handbook';

  let content;
  switch (path) {
    case '/check-in':
      content = <CheckInPage weather={journey.weather} onSelectWeather={handleSelectWeather} />;
      break;
    case '/masks':
      content = <MasksPage />;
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
