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
import { BlindBoxPage } from './pages/BlindBoxPage';
import { CheckInPage } from './pages/CheckInPage';
import { HandbookPage } from './pages/HandbookPage';
import { HomePage } from './pages/HomePage';
import { QuestionsPage } from './pages/QuestionsPage';
import { StatsPage } from './pages/StatsPage';

export function App() {
  const { path } = useHashRoute();
  const [journey, setJourney] = useState<JourneyState>(() => loadJourneyState());

  useEffect(() => {
    saveJourneyState(journey);
  }, [journey]);

  const hasProgress = journey.weather !== null || journey.openedCardIds.length > 0;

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
    case '/blindbox':
      content = (
        <BlindBoxPage
          openedCardIds={journey.openedCardIds}
          openedBoxNumber={journey.openedBoxNumber}
          onOpenCard={handleOpenCard}
        />
      );
      break;
    case '/questions':
      content = <QuestionsPage />;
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
