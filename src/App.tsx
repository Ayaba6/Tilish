import React from 'react';
import { usePlayerStore } from './store/usePlayerStore';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { LessonScreen } from './screens/LessonScreen';
import { PathScreen } from './screens/PathScreen';
import { PracticeScreen } from './screens/PracticeScreen';
import { PassportScreen } from './screens/PassportScreen';
import { GuideScreen } from './screens/GuideScreen';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { AdOverlay } from './ads/AdOverlay';
import { CarnetScreen } from './screens/CarnetScreen';
import { FlightScreen } from './screens/FlightScreen';
import { useUiStore } from './store/useUiStore';

export const App: React.FC = () => {
  const profile = usePlayerStore((s) => s.profile);
  const session = usePlayerStore((s) => s.session);
  const tab = usePlayerStore((s) => s.tab);
  const carnet = useUiStore((s) => s.carnet);
  const flight = useUiStore((s) => s.flight);

  return (
    <>
      {session ? (
        <LessonScreen key={session.title + session.exercises[0]?.key} />
      ) : !profile ? (
        <OnboardingScreen />
      ) : (
        <Home tab={tab} />
      )}
      {!session && profile && flight && <FlightScreen from={flight.from} to={flight.to} />}
      {!session && profile && carnet && <CarnetScreen cityId={carnet} />}
      <AdOverlay />
    </>
  );
};

const Home: React.FC<{ tab: string }> = ({ tab }) => {
  return (
    <div className="min-h-dvh bg-white">
      <TopBar />
      <main className="max-w-lg mx-auto">
        {tab === 'path' && <PathScreen />}
        {tab === 'practice' && <PracticeScreen />}
        {tab === 'guide' && <GuideScreen />}
        {tab === 'passport' && <PassportScreen />}
      </main>
      <BottomNav />
    </div>
  );
};

export default App;
