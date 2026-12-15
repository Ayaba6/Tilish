import type { AnswerStatus } from '../types';

export interface ExerciseProps<E> {
  ex: E;
  value: string | null;
  onChange: (value: string | null) => void;
  status: AnswerStatus;
}
