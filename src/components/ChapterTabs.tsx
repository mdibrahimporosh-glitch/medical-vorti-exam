import React, { useMemo } from 'react';
import { CHAPTERS, TYPES_BY_CHAPTER } from '../data/index';
import type { ChapterId, ChapterMeta, QuizMode, TypeStats } from '../types/biology';
import { countMasteredTypes, toBanglaDigits } from '../utils/quizEngine';

interface ChapterTabsProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  typeStats: Record<string, TypeStats>;
  onStartGlobalQuiz: (mode: Exclude<QuizMode, 'type'>) => void;
  onOpenRapidReview: () => void;
  crashMode: boolean;
  onToggleCrashMode: () => void;
  totalQuestions: number;
  totalTypesCount: number;
  diagramQuestionsCount: number;
  trapQuestionsCount: number;
}

export const ChapterTabs: React.FC<ChapterTabsProps> = ({
  activeChapter,
  onSelectChapter,
  typeStats,
  onStartGlobalQuiz,
  onOpenRapidReview,
  crashMode,
  onToggleCrashMode,
  totalQuestions,
  totalTypesCount,
  diagramQuestionsCount,
  trapQuestionsCount,
}) => {
  const phase1Chapters = useMemo(() => CHAPTERS.filter((c) => c.phase === 1), []);
  const phase2Chapters = useMemo(() => CHAPTERS.filter((c) => c.phase === 2), []);

  const totalRealMatQuestions = useMemo(
    () => CHAPTERS.reduce((sum, c) => sum + c.questionCount, 0),
    [],
  );
  const phase1MatCount = useMemo(
    () => phase1Chapters.reduce((sum, c) => sum + c.questionCount, 0),
    [phase1Chapters],
  );
  const phase2MatCount = useMemo(
    () => phase2Chapters.reduce((sum, c) => sum + c.questionCount, 0),
    [phase2Chapters],
  );

  const renderChapterGrid = (chapters: ChapterMeta[]) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
      {chapters.map((ch) => {
        const isActive = ch.id === activeChapter;
        const typesInCh = TYPES_BY_CHAPTER[ch.id] ?? [];
        const masteredInCh = countMasteredTypes(typesInCh, typeStats);

        return (
          <button
            key={ch.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectChapter(ch.id)}
            className={`text-left rounded-xl p-3 border transition-all cursor-pointer ${
              isActive
                ? 'bg-[#2E7D67]/[0.10] dark:bg-[#5FA892]/[0.14] border-[#2E7D67]/65 dark:border-[#5FA892]/65 shadow-xs'
                : 'bg-[#FCF9F2] dark:bg-[#211F1C] border-[#DFD6C5] dark:border-[#38342E] hover:border-[#C7B9A5] dark:hover:border-[#524C44]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-sm font-bold leading-snug ${
                  isActive
                    ? 'text-[#2E7D67] dark:text-[#5FA892]'
                    : 'text-[#2B2620] dark:text-[#E8E2D5]'
                }`}
              >
                {ch.shortTitle}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#6B6257] dark:text-[#A69F93] tabular-nums">
              <span>
                {ch.paperInfo} · {ch.typeCountBn}
              </span>
              <span
                className={
                  masteredInCh === ch.typeCount
                    ? 'font-semibold text-[#2E7D67] dark:text-[#5FA892]'
                    : ''
                }
              >
                {toBanglaDigits(masteredInCh)}/{toBanglaDigits(ch.typeCount)}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <section className="space-y-4">
      {/* Compact Hero / Global Practice Launchers */}
      <div className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-4 sm:p-5 flex flex-col gap-3.5">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#2E7D67] dark:text-[#5FA892]">
              চর্চা ২৬ বছরের আসল MBBS/MAT এনালাইসিস ও Final Touch ২০২৬ · {toBanglaDigits(CHAPTERS.length)} অধ্যায় ·{' '}
              {toBanglaDigits(totalRealMatQuestions)}টি MAT প্রশ্ন · {toBanglaDigits(totalTypesCount)}টি মাস্টার টাইপ ·{' '}
              {toBanglaDigits(totalQuestions)}টি প্র্যাকটিস MCQ
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-[#2B2620] dark:text-[#E8E2D5] text-balance leading-snug">
              শীর্ষ {toBanglaDigits(CHAPTERS.length)} অধ্যায়ে মেডিকেল জীববিজ্ঞানের প্রায় ৬১% প্রশ্ন কমন!
            </h2>
          </div>

          {/* 2-Day Crash Mode Quick Toggle in Hero */}
          <button
            type="button"
            onClick={onToggleCrashMode}
            aria-pressed={crashMode}
            data-testid="hero-crash-mode-btn"
            className={`inline-flex items-center justify-center px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              crashMode
                ? 'bg-[#B4691E] text-[#FCF9F2] border-[#B4691E] dark:bg-[#D9A05B] dark:text-[#181715] dark:border-[#D9A05B]'
                : 'bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 border-[#B4691E]/35 dark:border-[#D9A05B]/35 text-[#B4691E] dark:text-[#D9A05B] hover:bg-[#B4691E]/15 dark:hover:bg-[#D9A05B]/20'
            }`}
          >
            🔥 ২ দিনের ক্র্যাশ মোড {crashMode ? '(চালু)' : ''}
          </button>
        </div>

        {/* 4 Global Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onStartGlobalQuiz('rapid')}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#2E7D67] hover:bg-[#256A57] text-[#FCF9F2] dark:bg-[#5FA892] dark:hover:bg-[#6DB6A0] dark:text-[#181715] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
          >
            ⚡ র‍্যান্ডম ৩০s মেডিকেল র‍্যাপিড ফায়ার
          </button>

          <button
            type="button"
            onClick={() => onStartGlobalQuiz('diagram')}
            className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#B4691E]/35 dark:border-[#D9A05B]/35 bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 hover:bg-[#B4691E]/15 dark:hover:bg-[#D9A05B]/20 text-[#B4691E] dark:text-[#D9A05B] transition-colors cursor-pointer whitespace-nowrap"
          >
            🖼️ চিত্রভিত্তিক কুইজ ({toBanglaDigits(diagramQuestionsCount)})
          </button>

          <button
            type="button"
            onClick={() => onStartGlobalQuiz('trap')}
            className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#B84A42]/35 dark:border-[#D4726A]/35 bg-[#B84A42]/[0.08] dark:bg-[#D4726A]/10 hover:bg-[#B84A42]/15 dark:hover:bg-[#D4726A]/20 text-[#B84A42] dark:text-[#D4726A] transition-colors cursor-pointer whitespace-nowrap"
          >
            ⚠️ মেডিকেল ফাঁদ ও ব্যতিক্রম ({toBanglaDigits(trapQuestionsCount)})
          </button>

          <button
            type="button"
            onClick={onOpenRapidReview}
            data-testid="rapid-review-btn"
            className="inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border border-[#8C6D3F]/40 dark:border-[#C7B189]/40 bg-[#8C6D3F]/[0.08] dark:bg-[#C7B189]/10 hover:bg-[#8C6D3F]/15 dark:hover:bg-[#C7B189]/20 text-[#8C6D3F] dark:text-[#C7B189] transition-colors cursor-pointer whitespace-nowrap"
          >
            ⚡ Rapid Review গোল্ডেন শিট
          </button>
        </div>
      </div>

      {/* Grouped Phase 1 & Phase 2 Chapter Tabs */}
      <div role="tablist" aria-label="শীর্ষ ১০ অধ্যায় নির্বাচন করুন" className="space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6B6257] dark:text-[#A69F93] px-0.5">
            <span>ফেজ ১ — শীর্ষ ৫ অধ্যায় ({toBanglaDigits(phase1MatCount)}টি আসল MAT প্রশ্ন)</span>
            <span className="text-[#2E7D67] dark:text-[#5FA892]">দিন ১ টার্গেট</span>
          </div>
          {renderChapterGrid(phase1Chapters)}
        </div>

        {phase2Chapters.length > 0 && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6B6257] dark:text-[#A69F93] px-0.5">
              <span>ফেজ ২ — পরবর্তী ৫ অধ্যায় ({toBanglaDigits(phase2MatCount)}টি আসল MAT প্রশ্ন)</span>
              <span className="text-[#B4691E] dark:text-[#D9A05B]">দিন ২ টার্গেট</span>
            </div>
            {renderChapterGrid(phase2Chapters)}
          </div>
        )}
      </div>
    </section>
  );
};
