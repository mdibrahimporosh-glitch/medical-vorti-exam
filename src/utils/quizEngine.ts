import type {
  ChapterId,
  ImportanceLevel,
  MasterType,
  MemoryStrategy,
  Question,
  QuizMode,
  TypeStats,
  UserProgress,
} from '../types/biology';

export const STORAGE_KEY = 'mat_bio_phase1_v1';
export const ANTI_REPEAT_BUFFER_SIZE = 6;
export const QUESTION_TIME_LIMIT_SEC = 30;
export const CORRECT_MARK = 1.0;
export const WRONG_PENALTY = 0.25;

export function toBanglaDigits(value: number | string): string {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export function createDefaultProgress(): UserProgress {
  return {
    version: 1,
    theme: 'dark',
    soundEnabled: true,
    totalPracticed: 0,
    totalCorrect: 0,
    totalWrong: 0,
    netScore: 0,
    typeStats: {},
    recentQuestionIds: [],
    roundRobinIndexByPool: {},
  };
}

export function loadProgress(storage?: Pick<Storage, 'getItem'>): UserProgress {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return createDefaultProgress();
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...createDefaultProgress(),
      ...parsed,
      typeStats: parsed.typeStats ?? {},
      recentQuestionIds: Array.isArray(parsed.recentQuestionIds)
        ? parsed.recentQuestionIds.slice(-ANTI_REPEAT_BUFFER_SIZE)
        : [],
      roundRobinIndexByPool: parsed.roundRobinIndexByPool ?? {},
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(
  progress: UserProgress,
  storage?: Pick<Storage, 'setItem'>,
): void {
  const store = storage ?? (typeof window !== 'undefined' ? window.localStorage : undefined);
  if (!store) return;
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota errors
  }
}

export function calculateMedicalScore(correct: number, wrong: number): number {
  const raw = correct * CORRECT_MARK - wrong * WRONG_PENALTY;
  return Math.round(raw * 100) / 100;
}

export function formatScore(score: number): string {
  const sign = score > 0 ? '+' : score < 0 ? '-' : '';
  const abs = Math.abs(score).toFixed(2);
  return `${sign}${abs}`;
}

export function formatOvertimeTimer(secondsRemaining: number): {
  label: string;
  isOvertime: boolean;
  isWarning: boolean;
} {
  if (secondsRemaining < 0) {
    return {
      label: `-${Math.abs(secondsRemaining)}s`,
      isOvertime: true,
      isWarning: false,
    };
  }
  return {
    label: `${secondsRemaining}s`,
    isOvertime: false,
    isWarning: secondsRemaining <= 10,
  };
}

export function isTypeMastered(stats?: TypeStats): boolean {
  if (!stats) return false;
  if (stats.manualMastered === true) return true;
  if (stats.manualMastered === false) return false;
  if (stats.attempts < 3) return false;
  return stats.correct / stats.attempts >= 0.75;
}

export function countMasteredTypes(
  allTypes: MasterType[],
  typeStats: Record<string, TypeStats>,
): number {
  return allTypes.reduce((acc, t) => acc + (isTypeMastered(typeStats[t.id]) ? 1 : 0), 0);
}

export function recordAnswerInProgress(
  progress: UserProgress,
  question: Question,
  isCorrect: boolean,
): UserProgress {
  const prevType = progress.typeStats[question.typeId] ?? {
    attempts: 0,
    correct: 0,
    wrong: 0,
  };
  const updatedType: TypeStats = {
    ...prevType,
    attempts: prevType.attempts + 1,
    correct: prevType.correct + (isCorrect ? 1 : 0),
    wrong: prevType.wrong + (isCorrect ? 0 : 1),
  };

  const totalCorrect = progress.totalCorrect + (isCorrect ? 1 : 0);
  const totalWrong = progress.totalWrong + (isCorrect ? 0 : 1);
  const recent = [...progress.recentQuestionIds.filter((id) => id !== question.id), question.id].slice(
    -ANTI_REPEAT_BUFFER_SIZE,
  );

  return {
    ...progress,
    totalPracticed: progress.totalPracticed + 1,
    totalCorrect,
    totalWrong,
    netScore: calculateMedicalScore(totalCorrect, totalWrong),
    typeStats: {
      ...progress.typeStats,
      [question.typeId]: updatedType,
    },
    recentQuestionIds: recent,
  };
}

export function getQuizPool(
  allQuestions: Question[],
  mode: QuizMode,
  targetTypeId?: string,
): Question[] {
  if (mode === 'type' && targetTypeId) {
    return allQuestions.filter((q) => q.typeId === targetTypeId);
  }
  if (mode === 'diagram') {
    return allQuestions.filter((q) => Boolean(q.diagramId && q.diagramPartLetter));
  }
  if (mode === 'trap') {
    return allQuestions.filter((q) => Boolean(q.isTrap));
  }
  return allQuestions;
}

/**
 * Round-Robin across types (so multi-type modes rotate through chapters/types evenly)
 * combined with a 6-question anti-repeat buffer.
 */
export function buildRoundRobinOrder(pool: Question[]): Question[] {
  const byType = new Map<string, Question[]>();
  for (const q of pool) {
    const arr = byType.get(q.typeId) ?? [];
    arr.push(q);
    byType.set(q.typeId, arr);
  }
  const typeKeys = Array.from(byType.keys());
  const ordered: Question[] = [];
  let maxLen = 0;
  for (const arr of byType.values()) {
    if (arr.length > maxLen) maxLen = arr.length;
  }
  for (let round = 0; round < maxLen; round++) {
    for (const key of typeKeys) {
      const arr = byType.get(key)!;
      if (round < arr.length) {
        ordered.push(arr[round]);
      }
    }
  }
  return ordered;
}

export function selectNextQuestion(
  pool: Question[],
  poolKey: string,
  recentQuestionIds: string[],
  roundRobinIndexByPool: Record<string, number>,
): {
  question: Question | null;
  nextPointer: number;
  nextRecentIds: string[];
} {
  if (pool.length === 0) {
    return { question: null, nextPointer: 0, nextRecentIds: recentQuestionIds };
  }

  const ordered = buildRoundRobinOrder(pool);
  const startIdx = (roundRobinIndexByPool[poolKey] ?? 0) % ordered.length;
  const recentSet = new Set(recentQuestionIds.slice(-ANTI_REPEAT_BUFFER_SIZE));

  let chosenIndex = -1;
  for (let offset = 0; offset < ordered.length; offset++) {
    const candidateIdx = (startIdx + offset) % ordered.length;
    if (!recentSet.has(ordered[candidateIdx].id)) {
      chosenIndex = candidateIdx;
      break;
    }
  }

  // Fallback when pool size <= buffer size: pick least-recently-used candidate
  if (chosenIndex === -1) {
    chosenIndex = startIdx;
  }

  const chosen = ordered[chosenIndex];
  const nextPointer = (chosenIndex + 1) % ordered.length;
  const nextRecentIds = [
    ...recentQuestionIds.filter((id) => id !== chosen.id),
    chosen.id,
  ].slice(-ANTI_REPEAT_BUFFER_SIZE);

  return {
    question: chosen,
    nextPointer,
    nextRecentIds,
  };
}

export interface TypeFilterOptions {
  chapterId: ChapterId | 'all';
  importance: ImportanceLevel | 'all';
  memoryStrategy: MemoryStrategy | 'all';
  searchQuery: string;
}

export function filterMasterTypes(
  types: MasterType[],
  options: TypeFilterOptions,
): MasterType[] {
  const query = options.searchQuery.trim().toLowerCase();

  return types.filter((item) => {
    // When searching globally, allow cross-chapter search if query is present?
    // Keep active chapter unless chapterId === 'all'
    if (options.chapterId !== 'all' && item.chapterId !== options.chapterId) {
      return false;
    }
    if (options.importance !== 'all' && item.importance !== options.importance) {
      return false;
    }
    if (options.memoryStrategy !== 'all' && item.memoryStrategy !== options.memoryStrategy) {
      return false;
    }
    if (query.length > 0) {
      const twistTokens = (item.infoTwists ?? []).flatMap((pair) => [pair.left, pair.right]);
      const haystack = [
        item.title,
        item.memoryHeadline,
        item.memoryContent,
        ...item.quickSummary,
        ...item.nctbBasics,
        ...(item.update2026 ?? []),
        ...twistTokens,
        ...item.medicalTraps,
        ...item.recentYears,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    }
    return true;
  });
}
