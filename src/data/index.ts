import { CHAPTERS, MEMORY_STRATEGY_META } from './chapters';
import { TYPES_CH1 } from './types_ch1';
import { TYPES_CH2 } from './types_ch2';
import { TYPES_CH3 } from './types_ch3';
import { TYPES_CH4 } from './types_ch4';
import { TYPES_CH5 } from './types_ch5';
import { QUESTIONS_CH1 } from './questions_ch1';
import { QUESTIONS_CH2 } from './questions_ch2';
import { QUESTIONS_CH3 } from './questions_ch3';
import { QUESTIONS_CH4 } from './questions_ch4';
import { QUESTIONS_CH5 } from './questions_ch5';
import type { ChapterId, MasterType, Question } from '../types/biology';

export { CHAPTERS, MEMORY_STRATEGY_META };

export const ALL_TYPES: MasterType[] = [
  ...TYPES_CH1,
  ...TYPES_CH2,
  ...TYPES_CH3,
  ...TYPES_CH4,
  ...TYPES_CH5,
];

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_CH1,
  ...QUESTIONS_CH2,
  ...QUESTIONS_CH3,
  ...QUESTIONS_CH4,
  ...QUESTIONS_CH5,
];

export const TYPES_BY_CHAPTER: Record<ChapterId, MasterType[]> = {
  ch1: TYPES_CH1,
  ch2: TYPES_CH2,
  ch3: TYPES_CH3,
  ch4: TYPES_CH4,
  ch5: TYPES_CH5,
};

export const TYPE_MAP: Record<string, MasterType> = Object.fromEntries(
  ALL_TYPES.map((t) => [t.id, t]),
);
