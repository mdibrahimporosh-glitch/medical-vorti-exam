import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChapterTabs } from './components/ChapterTabs';
import { FilterBar } from './components/FilterBar';
import { QuizModal } from './components/QuizModal';
import { RapidReviewModal } from './components/RapidReviewModal';
import { TopBar } from './components/TopBar';
import { TypeCard } from './components/TypeCard';
import { ALL_QUESTIONS, ALL_TYPES, CHAPTERS, TYPES_BY_CHAPTER } from './data/index';
import type {
  ChapterId,
  ImportanceLevel,
  MemoryStrategy,
  Question,
  QuizMode,
  UserProgress,
} from './types/biology';
import { useOnlineStatus } from './hooks/usePWAInstall';
import { playChime } from './utils/audio';
import {
  countMasteredTypes,
  createDefaultProgress,
  filterMasterTypes,
  getQuizPool,
  isTypeMastered,
  loadProgress,
  recordAnswerInProgress,
  saveProgress,
  selectNextQuestion,
  toBanglaDigits,
} from './utils/quizEngine';

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeChapter, setActiveChapter] = useState<ChapterId>('ch1');
  const [importance, setImportance] = useState<ImportanceLevel | 'all'>('all');
  const [crashMode, setCrashMode] = useState(false);
  const [rapidReviewOpen, setRapidReviewOpen] = useState(false);
  const [memoryStrategy, setMemoryStrategy] = useState<MemoryStrategy | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchAllChapters, setSearchAllChapters] = useState(false);

  // Quiz Modal state
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizMode, setQuizMode] = useState<QuizMode>('rapid');
  const [quizTargetTypeId, setQuizTargetTypeId] = useState<string | undefined>(undefined);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [sessionAnswered, setSessionAnswered] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionWrong, setSessionWrong] = useState(0);

  const isOnline = useOnlineStatus();

  // Sync Tailwind .dark class on <html> and mobile status bar theme-color
  useEffect(() => {
    const root = document.documentElement;
    if (progress.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', progress.theme === 'dark' ? '#181715' : '#F5F0E6');
    }
  }, [progress.theme]);

  // Persist progress to localStorage under mat_bio_phase1_v1
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const masteredCount = useMemo(
    () => countMasteredTypes(ALL_TYPES, progress.typeStats),
    [progress.typeStats],
  );

  const highestTypes = useMemo(
    () => ALL_TYPES.filter((t) => t.importance === 'highest'),
    [],
  );

  const crashMasteredCount = useMemo(
    () => countMasteredTypes(highestTypes, progress.typeStats),
    [highestTypes, progress.typeStats],
  );

  const diagramPoolCount = useMemo(
    () => getQuizPool(ALL_QUESTIONS, 'diagram').length,
    [],
  );
  const trapPoolCount = useMemo(
    () => getQuizPool(ALL_QUESTIONS, 'trap').length,
    [],
  );

  const questionCountByType = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of ALL_QUESTIONS) {
      counts[q.typeId] = (counts[q.typeId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const effectiveScopeChapter: ChapterId | 'all' =
    searchAllChapters && searchQuery.trim().length > 0 ? 'all' : activeChapter;

  const effectiveImportance: ImportanceLevel | 'all' = crashMode ? 'highest' : importance;

  const filteredTypes = useMemo(
    () =>
      filterMasterTypes(ALL_TYPES, {
        chapterId: effectiveScopeChapter,
        importance: effectiveImportance,
        memoryStrategy,
        searchQuery,
      }),
    [effectiveScopeChapter, effectiveImportance, memoryStrategy, searchQuery],
  );

  const totalInScope =
    effectiveScopeChapter === 'all'
      ? ALL_TYPES.length
      : TYPES_BY_CHAPTER[effectiveScopeChapter].length;

  const activeChapterMeta = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];

  const currentQuizPool = useMemo(
    () => getQuizPool(ALL_QUESTIONS, quizMode, quizTargetTypeId),
    [quizMode, quizTargetTypeId],
  );

  const launchQuiz = useCallback(
    (mode: QuizMode, targetTypeId?: string) => {
      const pool = getQuizPool(ALL_QUESTIONS, mode, targetTypeId);
      const poolKey = mode === 'type' && targetTypeId ? `type:${targetTypeId}` : mode;

      setProgress((prev) => {
        const picked = selectNextQuestion(
          pool,
          poolKey,
          prev.recentQuestionIds,
          prev.roundRobinIndexByPool,
        );
        setCurrentQuestion(picked.question);
        return {
          ...prev,
          roundRobinIndexByPool: {
            ...prev.roundRobinIndexByPool,
            [poolKey]: picked.nextPointer,
          },
        };
      });

      setQuizMode(mode);
      setQuizTargetTypeId(targetTypeId);
      setSessionAnswered(0);
      setSessionCorrect(0);
      setSessionWrong(0);
      setQuizOpen(true);
      playChime('click', progress.soundEnabled);
    },
    [progress.soundEnabled],
  );

  const handleSelectAnswer = useCallback(
    (optionIndex: number) => {
      if (!currentQuestion) return;
      const isCorrect = optionIndex === currentQuestion.correctIndex;
      playChime(isCorrect ? 'correct' : 'wrong', progress.soundEnabled);
      setSessionAnswered((n) => n + 1);
      if (isCorrect) {
        setSessionCorrect((n) => n + 1);
      } else {
        setSessionWrong((n) => n + 1);
      }
      setProgress((prev) => recordAnswerInProgress(prev, currentQuestion, isCorrect));
    },
    [currentQuestion, progress.soundEnabled],
  );

  const handleNextQuestion = useCallback(() => {
    const pool = getQuizPool(ALL_QUESTIONS, quizMode, quizTargetTypeId);
    const poolKey = quizMode === 'type' && quizTargetTypeId ? `type:${quizTargetTypeId}` : quizMode;

    setProgress((prev) => {
      const picked = selectNextQuestion(
        pool,
        poolKey,
        prev.recentQuestionIds,
        prev.roundRobinIndexByPool,
      );
      setCurrentQuestion(picked.question);
      return {
        ...prev,
        roundRobinIndexByPool: {
          ...prev.roundRobinIndexByPool,
          [poolKey]: picked.nextPointer,
        },
      };
    });
  }, [quizMode, quizTargetTypeId]);

  const handleToggleMastered = useCallback(
    (typeId: string) => {
      playChime('click', progress.soundEnabled);
      setProgress((prev) => {
        const existing = prev.typeStats[typeId] ?? { attempts: 0, correct: 0, wrong: 0 };
        const currentlyMastered = isTypeMastered(existing);
        return {
          ...prev,
          typeStats: {
            ...prev.typeStats,
            [typeId]: {
              ...existing,
              manualMastered: !currentlyMastered,
            },
          },
        };
      });
    },
    [progress.soundEnabled],
  );

  const handleToggleCrashMode = useCallback(() => {
    playChime('click', progress.soundEnabled);
    setCrashMode((prev) => {
      const next = !prev;
      setImportance(next ? 'highest' : 'all');
      return next;
    });
  }, [progress.soundEnabled]);

  const handleChangeImportance = useCallback((val: ImportanceLevel | 'all') => {
    setImportance(val);
    if (val !== 'highest') {
      setCrashMode(false);
    }
  }, []);

  const handleToggleTheme = () => {
    playChime('click', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      if (next) playChime('click', true);
      return { ...prev, soundEnabled: next };
    });
  };

  const handleResetProgress = () => {
    setProgress((prev) => ({
      ...createDefaultProgress(),
      theme: prev.theme,
      soundEnabled: prev.soundEnabled,
    }));
  };

  const handleResetFilters = () => {
    setCrashMode(false);
    setImportance('all');
    setMemoryStrategy('all');
    setSearchQuery('');
    setSearchAllChapters(false);
  };

  return (
    <div className="min-h-screen bg-[#F5F0E6] dark:bg-[#181715] text-[#2B2620] dark:text-[#E8E2D5] transition-colors">
      <TopBar
        totalPracticed={progress.totalPracticed}
        masteredCount={masteredCount}
        totalTypes={ALL_TYPES.length}
        netScore={progress.netScore}
        theme={progress.theme}
        soundEnabled={progress.soundEnabled}
        onToggleTheme={handleToggleTheme}
        onToggleSound={handleToggleSound}
        onResetProgress={handleResetProgress}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        <ChapterTabs
          activeChapter={activeChapter}
          onSelectChapter={(id) => {
            setActiveChapter(id);
            playChime('click', progress.soundEnabled);
          }}
          typeStats={progress.typeStats}
          onStartGlobalQuiz={(mode) => launchQuiz(mode)}
          onOpenRapidReview={() => {
            playChime('click', progress.soundEnabled);
            setRapidReviewOpen(true);
          }}
          crashMode={crashMode}
          onToggleCrashMode={handleToggleCrashMode}
          totalQuestions={ALL_QUESTIONS.length}
          totalTypesCount={ALL_TYPES.length}
          diagramQuestionsCount={diagramPoolCount}
          trapQuestionsCount={trapPoolCount}
        />

        <FilterBar
          importance={effectiveImportance}
          onChangeImportance={handleChangeImportance}
          crashMode={crashMode}
          onToggleCrashMode={handleToggleCrashMode}
          crashMasteredCount={crashMasteredCount}
          crashTotalCount={highestTypes.length}
          memoryStrategy={memoryStrategy}
          onChangeMemoryStrategy={setMemoryStrategy}
          searchQuery={searchQuery}
          onChangeSearchQuery={setSearchQuery}
          searchAllChapters={searchAllChapters}
          onToggleSearchAllChapters={() => setSearchAllChapters((v) => !v)}
          totalChaptersCount={CHAPTERS.length}
          matchedCount={filteredTypes.length}
          totalInScope={totalInScope}
        />

        {/* Active Chapter Header Summary */}
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#2B2620] dark:text-[#E8E2D5]">
              {effectiveScopeChapter === 'all'
                ? `সব ${toBanglaDigits(CHAPTERS.length)} অধ্যায়ে সার্চের ফলাফল`
                : `${activeChapterMeta.rankBn} ${activeChapterMeta.title} — ${activeChapterMeta.paperInfo}`}
            </h2>
            {effectiveScopeChapter !== 'all' && (
              <p className="text-xs sm:text-sm text-[#6B6257] dark:text-[#A69F93]">
                সাম্প্রতিক সাল:{' '}
                <span className="font-mono text-xs text-[#8C6D3F] dark:text-[#C7B189]">
                  {activeChapterMeta.recentYearsSummary}
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Master Type Cards List */}
        {filteredTypes.length === 0 ? (
          <div className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-8 text-center space-y-3">
            <p className="text-base font-semibold text-[#2B2620] dark:text-[#E8E2D5]">
              এই ফিল্টার বা সার্চে কোনো মাস্টার টাইপ পাওয়া যায়নি
            </p>
            <p className="text-sm text-[#6B6257] dark:text-[#A69F93]">
              অন্য অধ্যায় দেখতে &quot;সব {toBanglaDigits(CHAPTERS.length)} অধ্যায়ে খুঁজুন&quot; চালু করুন অথবা ফিল্টার রিসেট করুন।
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#2E7D67] hover:bg-[#256A57] text-[#FCF9F2] dark:bg-[#5FA892] dark:hover:bg-[#6DB6A0] dark:text-[#181715] transition-colors cursor-pointer"
            >
              সব ফিল্টার রিসেট করুন
            </button>
          </div>
        ) : (
          <div className="space-y-5">
            {filteredTypes.map((typeItem) => (
              <TypeCard
                key={typeItem.id}
                typeItem={typeItem}
                stats={progress.typeStats[typeItem.id]}
                questionCountInBank={questionCountByType[typeItem.id] ?? 0}
                onPracticeType={(id) => launchQuiz('type', id)}
                onToggleMastered={handleToggleMastered}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 py-8 mt-6 border-t border-[#DFD6C5] dark:border-[#38342E] text-center text-xs text-[#6B6257] dark:text-[#A69F93]">
        তথ্যসূত্র: চর্চা ২৬ বছরের MBBS/MAT প্রশ্নব্যাংক এনালাইসিস (২০০০–২০২৬), উন্মেষ Final Touch ২০২৬ ও NCTB জীববিজ্ঞান ১ম (আবুল হাসান) এবং ২য় পত্র (গাজী আজমল)। অফলাইনে সম্পূর্ণ ব্যবহারযোগ্য।
      </footer>

      <QuizModal
        isOpen={quizOpen}
        mode={quizMode}
        targetTypeId={quizTargetTypeId}
        currentQuestion={currentQuestion}
        sessionAnswered={sessionAnswered}
        sessionCorrect={sessionCorrect}
        sessionWrong={sessionWrong}
        poolSize={currentQuizPool.length}
        onSelectAnswer={handleSelectAnswer}
        onNextQuestion={handleNextQuestion}
        onClose={() => setQuizOpen(false)}
        onOvertimeTick={() => playChime('overtime', progress.soundEnabled)}
      />

      <RapidReviewModal
        isOpen={rapidReviewOpen}
        onClose={() => setRapidReviewOpen(false)}
      />

      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          data-testid="offline-mode-banner"
          className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl border border-[#B4691E]/40 dark:border-[#D9A05B]/40 bg-[#FCF9F2]/95 dark:bg-[#211F1C]/95 px-3 py-2 text-xs font-medium text-[#2B2620] dark:text-[#E8E2D5] shadow-lg backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-[#2E7D67] dark:bg-[#5FA892]" />
          <span>অফলাইন মোড চালু — সব অধ্যায়, ছবি ও কুইজ ক্যাশ থেকে চলছে</span>
        </div>
      )}
    </div>
  );
}
