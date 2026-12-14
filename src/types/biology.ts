export type ImportanceLevel = 'highest' | 'medium';

export type MemoryStrategy = 'rhyme' | 'logic' | 'visual' | 'table' | 'fact';

export type ChapterId = 'ch1' | 'ch2' | 'ch3' | 'ch4' | 'ch5';

export type DiagramId =
  | 'plasmodium_cycle'
  | 'virus_vs_bacteria_diseases'
  | 't2_phage_tmv'
  | 'bacteria_structure'
  | 'bacterial_diseases_chart'
  | 'nitrogen_bacteria'
  | 'entamoeba_vs_plasmodium'
  | 'glycolysis_krebs'
  | 'mineral_absorption'
  | 'z_scheme'
  | 'anaerobic_fermentation'
  | 'stomata_open_close'
  | 'diffusion_osmosis'
  | 'c4_vs_c3'
  | 'human_brain'
  | 'endocrine_glands'
  | 'cranial_nerves'
  | 'human_eye'
  | 'human_ear'
  | 'enteric_nervous'
  | 'five_wbc'
  | 'heart_valves_nodes'
  | 'cardiac_cycle'
  | 'blood_ph_lymph'
  | 'blood_clotting'
  | 'heart_disease_tools'
  | 'circulation_paths'
  | 'villus_layers'
  | 'digestive_enzymes'
  | 'liver_gallbladder_pancreas'
  | 'islets_hormones'
  | 'stomach_parietal'
  | 'tooth_tongue'
  | 'bmi_nutrition';

export interface ChapterMeta {
  id: ChapterId;
  rank: number;
  rankBn: string;
  title: string;
  shortTitle: string;
  paperInfo: string;
  questionCount: number;
  questionCountBn: string;
  typeCount: number;
  typeCountBn: string;
  recentYearsSummary: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface MasterType {
  id: string;
  chapterId: ChapterId;
  typeNumber: number;
  title: string;
  importance: ImportanceLevel;
  questionCount: number;
  questionCountBn: string;
  recentYears: string[];
  memoryStrategy: MemoryStrategy;
  memoryHeadline: string;
  memoryContent: string;
  quickSummary: string[];
  nctbBasics: string[];
  comparisonTable: ComparisonTable;
  realMatExamples: { year: string; question: string; answer: string }[];
  medicalTraps: string[];
  diagramId: DiagramId;
  hasInteractiveDiagram: boolean;
}

export interface Question {
  id: string;
  typeId: string;
  chapterId: ChapterId;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  memoryTrick: string;
  yearTag?: string;
  isTrap?: boolean;
  diagramId?: DiagramId;
  diagramPartLetter?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
}

export interface TypeStats {
  attempts: number;
  correct: number;
  wrong: number;
  manualMastered?: boolean;
}

export interface UserProgress {
  version: number;
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  totalPracticed: number;
  totalCorrect: number;
  totalWrong: number;
  netScore: number;
  typeStats: Record<string, TypeStats>;
  recentQuestionIds: string[];
  roundRobinIndexByPool: Record<string, number>;
}

export type QuizMode = 'type' | 'rapid' | 'diagram' | 'trap';

export interface DiagramLabelMeta {
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  labelBn: string;
}
