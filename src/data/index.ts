import { CHAPTERS, MEMORY_STRATEGY_META } from './chapters';
import { RAPID_REVIEW_TABS } from './rapidReview';
import { TYPES_CH1 } from './types_ch1';
import { TYPES_CH2 } from './types_ch2';
import { TYPES_CH3 } from './types_ch3';
import { TYPES_CH4 } from './types_ch4';
import { TYPES_CH5 } from './types_ch5';
import { TYPES_CH6 } from './types_ch6';
import { TYPES_CH7 } from './types_ch7';
import { TYPES_CH8 } from './types_ch8';
import { TYPES_CH9 } from './types_ch9';
import { TYPES_CH10 } from './types_ch10';
import { QUESTIONS_CH1 } from './questions_ch1';
import { QUESTIONS_CH2 } from './questions_ch2';
import { QUESTIONS_CH3 } from './questions_ch3';
import { QUESTIONS_CH4 } from './questions_ch4';
import { QUESTIONS_CH5 } from './questions_ch5';
import { QUESTIONS_CH6 } from './questions_ch6';
import { QUESTIONS_CH7 } from './questions_ch7';
import { QUESTIONS_CH8 } from './questions_ch8';
import { QUESTIONS_CH9 } from './questions_ch9';
import { QUESTIONS_CH10 } from './questions_ch10';
import type { ChapterId, MasterType, Question } from '../types/biology';

export { CHAPTERS, MEMORY_STRATEGY_META, RAPID_REVIEW_TABS };

export const ALL_TYPES: MasterType[] = [
  ...TYPES_CH1,
  ...TYPES_CH2,
  ...TYPES_CH3,
  ...TYPES_CH4,
  ...TYPES_CH5,
  ...TYPES_CH6,
  ...TYPES_CH7,
  ...TYPES_CH8,
  ...TYPES_CH9,
  ...TYPES_CH10,
];

export const ALL_QUESTIONS: Question[] = [
  ...QUESTIONS_CH1,
  ...QUESTIONS_CH2,
  ...QUESTIONS_CH3,
  ...QUESTIONS_CH4,
  ...QUESTIONS_CH5,
  ...QUESTIONS_CH6,
  ...QUESTIONS_CH7,
  ...QUESTIONS_CH8,
  ...QUESTIONS_CH9,
  ...QUESTIONS_CH10,
];

export const TYPES_BY_CHAPTER: Record<ChapterId, MasterType[]> = {
  ch1: TYPES_CH1,
  ch2: TYPES_CH2,
  ch3: TYPES_CH3,
  ch4: TYPES_CH4,
  ch5: TYPES_CH5,
  ch6: TYPES_CH6,
  ch7: TYPES_CH7,
  ch8: TYPES_CH8,
  ch9: TYPES_CH9,
  ch10: TYPES_CH10,
};

export const TYPE_MAP: Record<string, MasterType> = Object.fromEntries(
  ALL_TYPES.map((t) => [t.id, t]),
);
