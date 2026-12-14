import React from 'react';
import { CHAPTERS } from '../data/index';
import type { ChapterId, QuizMode, TypeStats } from '../types/biology';
import { TYPES_BY_CHAPTER } from '../data/index';
import { countMasteredTypes, toBanglaDigits } from '../utils/quizEngine';

interface ChapterTabsProps {
  activeChapter: ChapterId;
  onSelectChapter: (id: ChapterId) => void;
  typeStats: Record<string, TypeStats>;
  onStartGlobalQuiz: (mode: Exclude<QuizMode, 'type'>) => void;
  totalQuestions: number;
  diagramQuestionsCount: number;
  trapQuestionsCount: number;
}

export const ChapterTabs: React.FC<ChapterTabsProps> = ({
  activeChapter,
  onSelectChapter,
  typeStats,
  onStartGlobalQuiz,
  totalQuestions,
  diagramQuestionsCount,
  trapQuestionsCount,
}) => {
  return (
    <section className="space-y-4">
      {/* Compact Hero / Global Practice Launchers */}
      <div className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-4 sm:p-5 flex flex-col gap-3.5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#2E7D67] dark:text-[#5FA892]">
            চর্চা ২৬ বছরের আসল MBBS/MAT এনালাইসিস (২০০০–২০২৬) · ২৭৮টি প্রশ্ন · ৩৪টি মাস্টার টাইপ · {toBanglaDigits(totalQuestions)}টি প্র্যাকটিস MCQ
          </p>
          <h2 className="text-lg sm:text-xl font-bold text-[#2B2620] dark:text-[#E8E2D5] text-balance leading-snug">
            শীর্ষ ৫ অধ্যায়ে মেডিকেল জীববিজ্ঞানের প্রায় ৩৯% প্রশ্ন কমন!
          </h2>
        </div>

        {/* 3 Global Quiz Mode Buttons */}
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
        </div>
      </div>

      {/* 5 Ranked Chapter Tabs */}
      <div
        role="tablist"
        aria-label="শীর্ষ ৫ অধ্যায় নির্বাচন করুন"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5"
      >
        {CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapter;
          const masteredInCh = countMasteredTypes(TYPES_BY_CHAPTER[ch.id], typeStats);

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
    </section>
  );
};
