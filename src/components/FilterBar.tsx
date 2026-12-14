import React from 'react';
import { Flame, Search, X } from 'lucide-react';
import { MEMORY_STRATEGY_META } from '../data/index';
import type { ImportanceLevel, MemoryStrategy } from '../types/biology';
import { toBanglaDigits } from '../utils/quizEngine';

interface FilterBarProps {
  importance: ImportanceLevel | 'all';
  onChangeImportance: (val: ImportanceLevel | 'all') => void;
  crashMode: boolean;
  onToggleCrashMode: () => void;
  crashMasteredCount: number;
  crashTotalCount: number;
  memoryStrategy: MemoryStrategy | 'all';
  onChangeMemoryStrategy: (val: MemoryStrategy | 'all') => void;
  searchQuery: string;
  onChangeSearchQuery: (val: string) => void;
  searchAllChapters: boolean;
  onToggleSearchAllChapters: () => void;
  totalChaptersCount: number;
  matchedCount: number;
  totalInScope: number;
}

const STRATEGY_ORDER: MemoryStrategy[] = ['rhyme', 'visual', 'table', 'logic', 'fact'];

export const FilterBar: React.FC<FilterBarProps> = ({
  importance,
  onChangeImportance,
  crashMode,
  onToggleCrashMode,
  crashMasteredCount,
  crashTotalCount,
  memoryStrategy,
  onChangeMemoryStrategy,
  searchQuery,
  onChangeSearchQuery,
  searchAllChapters,
  onToggleSearchAllChapters,
  totalChaptersCount,
  matchedCount,
  totalInScope,
}) => {
  const crashPercent =
    crashTotalCount > 0 ? Math.round((crashMasteredCount / crashTotalCount) * 100) : 0;

  return (
    <section
      aria-label="ফিল্টার ও সার্চ"
      className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-3.5 sm:p-4 space-y-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
        {/* Importance Segmented Control + 2-Day Crash Mode Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleCrashMode}
            aria-pressed={crashMode}
            data-testid="filter-crash-mode-btn"
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap ${
              crashMode
                ? 'bg-[#B4691E] text-[#FCF9F2] border-[#B4691E] dark:bg-[#D9A05B] dark:text-[#181715] dark:border-[#D9A05B] shadow-xs'
                : 'bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 border-[#B4691E]/35 dark:border-[#D9A05B]/35 text-[#B4691E] dark:text-[#D9A05B] hover:bg-[#B4691E]/15 dark:hover:bg-[#D9A05B]/20'
            }`}
          >
            <Flame className="w-3.5 h-3.5 shrink-0" />
            <span>🔥 ২ দিনের ক্র্যাশ মোড (সর্বোচ্চ গুরুত্ব)</span>
          </button>

          <span className="text-xs font-medium text-[#6B6257] dark:text-[#A69F93]">গুরুত্ব:</span>
          <div className="inline-flex items-center p-1 rounded-lg bg-[#EFE8DA] dark:bg-[#2A2723] border border-[#DFD6C5] dark:border-[#38342E]">
            {(
              [
                { value: 'all', label: 'সব' },
                { value: 'highest', label: 'সর্বোচ্চ' },
                { value: 'medium', label: 'মাঝারি' },
              ] as const
            ).map((opt) => {
              const active = crashMode ? opt.value === 'highest' : importance === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChangeImportance(opt.value)}
                  aria-pressed={active}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#2E7D67] text-[#FCF9F2] dark:bg-[#5FA892] dark:text-[#181715] shadow-xs'
                      : 'text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Memory Strategy Filter */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-[#6B6257] dark:text-[#A69F93] mr-0.5">কৌশল:</span>
          <button
            type="button"
            onClick={() => onChangeMemoryStrategy('all')}
            aria-pressed={memoryStrategy === 'all'}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              memoryStrategy === 'all'
                ? 'bg-[#2E7D67] text-[#FCF9F2] border-[#2E7D67] dark:bg-[#5FA892] dark:text-[#181715] dark:border-[#5FA892]'
                : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] hover:border-[#C7B9A5] dark:hover:border-[#524C44]'
            }`}
          >
            সব কৌশল
          </button>
          {STRATEGY_ORDER.map((key) => {
            const meta = MEMORY_STRATEGY_META[key];
            const active = memoryStrategy === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onChangeMemoryStrategy(key)}
                aria-pressed={active}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#2E7D67] text-[#FCF9F2] border-[#2E7D67] dark:bg-[#5FA892] dark:text-[#181715] dark:border-[#5FA892]'
                    : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] hover:border-[#C7B9A5] dark:hover:border-[#524C44]'
                }`}
              >
                {meta.filterLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Slim 2-Day Crash Mode Progress Bar */}
      {crashMode && (
        <div
          data-testid="crash-mode-progress"
          className="rounded-xl border border-[#B4691E]/35 dark:border-[#D9A05B]/35 bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 px-3.5 py-2.5 space-y-1.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[#B4691E] dark:text-[#D9A05B]">
              ক্র্যাশ মোড প্রগ্রেস: {toBanglaDigits(crashMasteredCount)} / {toBanglaDigits(crashTotalCount)} সর্বোচ্চ গুরুত্বের টাইপ আয়ত্ত
            </span>
            <span className="font-mono font-semibold text-[#2E7D67] dark:text-[#5FA892]">
              {toBanglaDigits(crashPercent)}% সম্পন্ন
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#DFD6C5] dark:bg-[#38342E] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2E7D67] dark:bg-[#5FA892] transition-all duration-300"
              style={{ width: `${crashPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Real-time Search Row */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 pt-2 border-t border-[#DFD6C5]/80 dark:border-[#38342E]">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#6B6257] dark:text-[#A69F93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <label htmlFor="mat-search-input" className="sr-only">
            টাইপ, রোগ, এনজাইম, ছন্দ বা সাল খুঁজুন
          </label>
          <input
            id="mat-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => onChangeSearchQuery(e.target.value)}
            placeholder="খুঁজুন: যেমন প্লাজমোডিয়াম, সুক্রোজ, রাইবোসোম, ওমাটিডিয়াম, সারকোমিয়ার, কর্ডাটা..."
            className="w-full pl-9 pr-9 py-2 rounded-xl text-sm bg-[#EFE8DA]/75 dark:bg-[#2A2723] border border-[#DFD6C5] dark:border-[#38342E] text-[#2B2620] dark:text-[#E8E2D5] placeholder:text-[#6B6257]/75 dark:placeholder:text-[#A69F93]/75 focus:outline-none focus:border-[#2E7D67] dark:focus:border-[#5FA892]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onChangeSearchQuery('')}
              aria-label="সার্চ মুছে ফেলুন"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-[#6B6257] dark:text-[#A69F93] shrink-0">
          <label className="inline-flex items-center gap-1.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={searchAllChapters}
              onChange={onToggleSearchAllChapters}
              className="rounded border-[#DFD6C5] dark:border-[#38342E] accent-[#2E7D67] dark:accent-[#5FA892]"
            />
            <span>সব {toBanglaDigits(totalChaptersCount)} অধ্যায়ে খুঁজুন</span>
          </label>
          <span className="tabular-nums font-medium text-[#2B2620] dark:text-[#E8E2D5]">
            দেখানো হচ্ছে {toBanglaDigits(matchedCount)}/{toBanglaDigits(totalInScope)} টাইপ
          </span>
        </div>
      </div>
    </section>
  );
};
