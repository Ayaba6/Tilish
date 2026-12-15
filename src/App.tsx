import React from 'react';
import { useGameStore } from './store/useGameStore';
import { LevelMap } from './components/LevelMap';
import { GameScreen } from './components/GameScreen';

export const App: React.FC = () => {
  const screen = useGameStore((s) => s.screen);
  return screen === 'game' ? <GameScreen /> : <LevelMap />;
};

export default App;
