import React from 'react';
import type { Exercise } from '../types';
import type { ExerciseProps } from './types';
import { ChooseView } from './ChooseView';
import { MatchView } from './MatchView';
import { BuildView } from './BuildView';
import { FillView } from './FillView';
import { DialogueView } from './DialogueView';
import { TrapView } from './TrapView';
import { SpeakView } from './SpeakView';

export const ExerciseView: React.FC<ExerciseProps<Exercise>> = (props) => {
  const { ex } = props;
  switch (ex.kind) {
    case 'choose':
    case 'listen':
      return <ChooseView {...props} ex={ex} />;
    case 'match':
      return <MatchView {...props} ex={ex} />;
    case 'spell':
    case 'order':
      return <BuildView {...props} ex={ex} />;
    case 'fill':
      return <FillView {...props} ex={ex} />;
    case 'dialogue':
      return <DialogueView {...props} ex={ex} />;
    case 'trap':
      return <TrapView {...props} ex={ex} />;
    case 'speak':
      return <SpeakView {...props} ex={ex} />;
  }
};
