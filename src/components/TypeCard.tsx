import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { MEMORY_STRATEGY_META } from '../data/index';
import type { MasterType, TypeStats } from '../types/biology';
import { isTypeMastered, toBanglaDigits } from '../utils/quizEngine';
import { DiagramRenderer } from './diagrams/DiagramRenderer';

interface TypeCardProps {
  typeItem: MasterType;
  stats?: TypeStats;
  questionCountInBank: number;
  onPracticeType: (typeId: string) => void;
  onToggleMastered: (typeId: string) => void;
}

export const TypeCard: React.FC<TypeCardProps> = ({
  typeItem,
  stats,
  questionCountInBank,
  onPracticeType,
  onToggleMastered,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [hideLabels, setHideLabels] = useState(false);

  const strategy = MEMORY_STRATEGY_META[typeItem.memoryStrategy];
  const mastered = isTypeMastered(stats);
  const attempts = stats?.attempts ?? 0;
  const accuracy = attempts > 0 ? Math.round(((stats?.correct ?? 0) / attempts) * 100) : null;

  return (
    <article
      data-testid={`type-card-${typeItem.id}`}
      className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] overflow-hidden transition-colors"
    >
      {/* Card Header */}
      <div className="px-4 sm:px-5 pt-4 sm:pt-5 pb-3.5 border-b border-[#DFD6C5]/80 dark:border-[#38342E] space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="space-y-1.5 min-w-0 flex-1">
            {/* Quiet metadata line + requested Smart Memory badge + real Chorcha count */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
              <span className="font-mono font-bold text-[#2E7D67] dark:text-[#5FA892]">
                টাইপ {toBanglaDigits(typeItem.typeNumber)}
              </span>
              <span aria-hidden="true" className="text-[#C7B9A5] dark:text-[#524C44]">
                ·
              </span>
              <span className="font-semibold text-[#B4691E] dark:text-[#D9A05B]">
                🔥 {typeItem.questionCountBn} বার এসেছে
              </span>
              <span aria-hidden="true" className="text-[#C7B9A5] dark:text-[#524C44]">
                ·
              </span>
              <span
                className={
                  typeItem.importance === 'highest'
                    ? 'font-semibold text-[#B84A42] dark:text-[#D4726A]'
                    : 'font-medium text-[#6B6257] dark:text-[#A69F93]'
                }
              >
                গুরুত্ব: {typeItem.importance === 'highest' ? 'সর্বোচ্চ' : 'মাঝারি'}
              </span>
              <span aria-hidden="true" className="text-[#C7B9A5] dark:text-[#524C44]">
                ·
              </span>
              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-semibold ${strategy.surfaceClass} ${strategy.accentClass}`}
              >
                {strategy.badgeLabel}
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-[#2B2620] dark:text-[#E8E2D5] leading-snug">
              {typeItem.title}
            </h3>

            {/* Recent MAT Years (clean unboxed metadata text) */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#6B6257] dark:text-[#A69F93]">
              <span className="font-medium text-[#6B6257] dark:text-[#A69F93]">সাম্প্রতিক MAT:</span>
              <span className="font-mono text-[11.5px] font-medium text-[#8C6D3F] dark:text-[#C7B189]">
                {typeItem.recentYears.join(' · ')}
              </span>
            </div>
          </div>

          {/* Mastery Button */}
          <button
            type="button"
            onClick={() => onToggleMastered(typeItem.id)}
            aria-pressed={mastered}
            aria-label={`${typeItem.title} আয়ত্ত হিসেবে চিহ্নিত করুন`}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
              mastered
                ? 'bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 border-[#2E7D67]/45 dark:border-[#5FA892]/45 text-[#2E7D67] dark:text-[#5FA892]'
                : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#6B6257] dark:text-[#A69F93] hover:border-[#2E7D67]/45 dark:hover:border-[#5FA892]/45'
            }`}
          >
            <CheckCircle2
              className={`w-3.5 h-3.5 ${
                mastered ? 'text-[#2E7D67] dark:text-[#5FA892]' : 'text-[#6B6257] dark:text-[#A69F93]'
              }`}
            />
            <span>{mastered ? 'আয়ত্ত হয়েছে' : 'আয়ত্ত চিহ্নিত'}</span>
            {accuracy !== null && (
              <span className="font-mono text-[11px] opacity-80">({toBanglaDigits(accuracy)}%)</span>
            )}
          </button>
        </div>
      </div>

      {/* Main Split Body: Left Plate + Right Smart Summary */}
      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Textbook Plate + Self-Test Button */}
        <div className="lg:col-span-5">
          <DiagramRenderer
            diagramId={typeItem.diagramId}
            hideLabels={hideLabels}
            onToggleHideLabels={() => setHideLabels((prev) => !prev)}
            typeLabel={`টাইপ ${toBanglaDigits(typeItem.typeNumber)}`}
          />
        </div>

        {/* Right: Quick Memory Hook + High-Yield Points + Top Trap Alert */}
        <div className="lg:col-span-7 space-y-4">
          {/* Smart Memory Hook */}
          <div className={`rounded-xl border p-3.5 ${strategy.surfaceClass}`}>
            <p className={`text-xs font-bold mb-1 ${strategy.accentClass}`}>
              {typeItem.memoryHeadline}
            </p>
            <p className="text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
              {typeItem.memoryContent}
            </p>
          </div>

          {/* 3 Golden Exam-Hall Lines */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#6B6257] dark:text-[#A69F93]">
              পরীক্ষার হলে ১ নজরে যা মনে রাখবে:
            </p>
            <ul className="space-y-2 text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
              {typeItem.quickSummary.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="font-mono text-xs font-bold text-[#2E7D67] dark:text-[#5FA892] mt-1 shrink-0">
                    {toBanglaDigits(idx + 1)}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Trap Preview */}
          {typeItem.medicalTraps[0] && (
            <div className="rounded-xl border border-[#B84A42]/30 dark:border-[#D4726A]/30 bg-[#B84A42]/[0.08] dark:bg-[#D4726A]/10 p-3.5 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-[#B84A42] dark:text-[#D4726A] shrink-0 mt-1" />
              <div className="text-xs sm:text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
                <strong className="font-semibold text-[#B84A42] dark:text-[#D4726A]">
                  মেডিকেল ফাঁদ:{' '}
                </strong>
                {typeItem.medicalTraps[0]}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-4 sm:px-5 py-3 bg-[#EFE8DA]/60 dark:bg-[#2A2723]/65 border-t border-[#DFD6C5]/80 dark:border-[#38342E] flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onPracticeType(typeItem.id)}
          aria-label={`টাইপ ${toBanglaDigits(typeItem.typeNumber)} প্র্যাকটিস (৩০s)`}
          className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#2E7D67] hover:bg-[#256A57] text-[#FCF9F2] dark:bg-[#5FA892] dark:hover:bg-[#6DB6A0] dark:text-[#181715] transition-colors cursor-pointer whitespace-nowrap"
        >
          ⚡ প্র্যাকটিস (৩০s) · {toBanglaDigits(questionCountInBank)} প্রশ্ন
        </button>

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-label={`টাইপ ${toBanglaDigits(typeItem.typeNumber)} বিস্তারিত ও মনে রাখার কৌশল`}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] text-[#2B2620] dark:text-[#E8E2D5] hover:border-[#2E7D67]/50 dark:hover:border-[#5FA892]/50 hover:text-[#2E7D67] dark:hover:text-[#5FA892] transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>বিস্তারিত ও মনে রাখার কৌশল</span>
          {drawerOpen ? (
            <ChevronUp className="w-4 h-4 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0" />
          )}
        </button>
      </div>

      {/* Expandable 4-Part Drawer */}
      {drawerOpen && (
        <div
          data-testid={`type-drawer-${typeItem.id}`}
          className="px-4 sm:px-5 py-5 border-t border-[#DFD6C5] dark:border-[#38342E] bg-[#F5F0E6]/70 dark:bg-[#181715]/75 space-y-6"
        >
          {/* Part 1: Memory Trick / Rhyme / Logic */}
          <section className="space-y-2">
            <h4 className="text-sm font-bold text-[#B4691E] dark:text-[#D9A05B]">
              💡 সবচেয়ে সহজে মনে রাখার ট্রিক / ছন্দ / লজিক
            </h4>
            <div className="rounded-xl border border-[#B4691E]/25 dark:border-[#D9A05B]/30 bg-[#B4691E]/[0.07] dark:bg-[#D9A05B]/10 p-3.5 text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
              <p className="font-semibold text-[#B4691E] dark:text-[#D9A05B] mb-1">
                {typeItem.memoryHeadline}
              </p>
              <p>{typeItem.memoryContent}</p>
            </div>
          </section>

          {/* Part 2: NCTB Core Basics */}
          <section className="space-y-2">
            <h4 className="text-sm font-bold text-[#2E7D67] dark:text-[#5FA892]">
              📖 সহজ বাংলায় মূল বেসিক (NCTB বইয়ের আসল লাইন)
            </h4>
            <ul className="rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-3.5 space-y-2 text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
              {typeItem.nctbBasics.map((line, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#2E7D67] dark:text-[#5FA892] mt-1">
                    {toBanglaDigits(i + 1)}.
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Part 3: Comparison Table & Real MAT Examples */}
          <section className="space-y-3">
            <h4 className="text-sm font-bold text-[#8C6D3F] dark:text-[#C7B189]">
              📊 তুলনামূলক ছক ও রিয়েল MAT উদাহরণ
            </h4>

            <div className="overflow-x-auto rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C]">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#DFD6C5] dark:border-[#38342E] bg-[#EFE8DA] dark:bg-[#2A2723]">
                    {typeItem.comparisonTable.headers.map((header, idx) => (
                      <th
                        key={idx}
                        className="px-3.5 py-2.5 font-bold text-[#2B2620] dark:text-[#E8E2D5]"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DFD6C5]/70 dark:divide-[#38342E]">
                  {typeItem.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-[#EFE8DA]/50 dark:hover:bg-[#2A2723]/60">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 text-[#6B6257] dark:text-[#A69F93] ${
                            cIdx === 0 ? 'font-semibold text-[#2B2620] dark:text-[#E8E2D5]' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Real MAT Examples */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {typeItem.realMatExamples.map((ex, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-3 text-xs sm:text-sm space-y-1 leading-[1.75]"
                >
                  <div className="font-mono text-[11px] font-semibold text-[#8C6D3F] dark:text-[#C7B189]">
                    {ex.year}
                  </div>
                  <p className="font-medium text-[#2B2620] dark:text-[#E8E2D5]">{ex.question}</p>
                  <p className="text-[#2E7D67] dark:text-[#5FA892] font-semibold">
                    উত্তর: {ex.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Part 3.5a: 2026 Update Info (shown only when present) */}
          {typeItem.update2026 && typeItem.update2026.length > 0 && (
            <section className="space-y-2" data-testid={`update2026-${typeItem.id}`}>
              <h4 className="text-sm font-bold text-[#2E7D67] dark:text-[#5FA892]">
                🆕 ২০২৬ আপডেট ইনফো (Final Touch ও এক্সট্রা রাইটার)
              </h4>
              <ul className="rounded-xl border border-[#2E7D67]/30 dark:border-[#5FA892]/30 bg-[#2E7D67]/[0.07] dark:bg-[#5FA892]/10 p-3.5 space-y-1.5 text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
                {typeItem.update2026.map((info, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#2E7D67] dark:text-[#5FA892] mt-1 shrink-0">
                      ★
                    </span>
                    <span>{info}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Part 3.5b: Information Twists (2-Column Confusion Killer) */}
          {typeItem.infoTwists && typeItem.infoTwists.length > 0 && (
            <section className="space-y-2" data-testid={`infoTwists-${typeItem.id}`}>
              <h4 className="text-sm font-bold text-[#B4691E] dark:text-[#D9A05B]">
                ⚡ ইনফরমেশন টুইস্ট (কনফিউশন কিলার)
              </h4>
              <div className="rounded-xl border border-[#B4691E]/30 dark:border-[#D9A05B]/30 bg-[#B4691E]/[0.06] dark:bg-[#D9A05B]/[0.09] overflow-hidden divide-y divide-[#DFD6C5]/75 dark:divide-[#38342E]">
                {typeItem.infoTwists.map((pair, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm leading-[1.65]"
                  >
                    <div className="text-[#2B2620] dark:text-[#E8E2D5] font-medium">
                      {pair.left}
                    </div>
                    <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-[#EFE8DA] dark:bg-[#2A2723] border border-[#B4691E]/30 dark:border-[#D9A05B]/35 text-[11px] font-bold text-[#B4691E] dark:text-[#D9A05B] w-fit">
                      বনাম
                    </span>
                    <div className="text-[#2B2620] dark:text-[#E8E2D5] font-medium">
                      {pair.right}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Part 4: Medical Traps */}
          <section className="space-y-2">
            <h4 className="text-sm font-bold text-[#B84A42] dark:text-[#D4726A]">
              ⚠️ মেডিকেল ফাঁদ ("নিচের কোনটি নয়?" ও কনফিউজিং ব্যতিক্রম)
            </h4>
            <ul className="rounded-xl border border-[#B84A42]/30 dark:border-[#D4726A]/30 bg-[#B84A42]/[0.08] dark:bg-[#D4726A]/10 p-3.5 space-y-2 text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
              {typeItem.medicalTraps.map((trap, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-[#B84A42] dark:text-[#D4726A] mt-1">
                    !
                  </span>
                  <span>{trap}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      )}
    </article>
  );
};
