import React from 'react';
import { Search, X } from 'lucide-react';
import { MEMORY_STRATEGY_META } from '../data/index';
import type { ImportanceLevel, MemoryStrategy } from '../types/biology';
import { toBanglaDigits } from '../utils/quizEngine';

interface FilterBarProps {
  importance: ImportanceLevel | 'all';
  onChangeImportance: (val: ImportanceLevel | 'all') => void;
  memoryStrategy: MemoryStrategy | 'all';
  onChangeMemoryStrategy: (val: MemoryStrategy | 'all') => void;
  searchQuery: string;
  onChangeSearchQuery: (val: string) => void;
  searchAllChapters: boolean;
  onToggleSearchAllChapters: () => void;
  matchedCount: number;
  totalInScope: number;
}

const STRATEGY_ORDER: MemoryStrategy[] = ['rhyme', 'visual', 'table', 'logic', 'fact'];

export const FilterBar: React.FC<FilterBarProps> = ({
  importance,
  onChangeImportance,
  memoryStrategy,
  onChangeMemoryStrategy,
  searchQuery,
  onChangeSearchQuery,
  searchAllChapters,
  onToggleSearchAllChapters,
  matchedCount,
  totalInScope,
}) => {
  return (
    <section
      aria-label="ফিল্টার ও সার্চ"
      className="rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-3.5 sm:p-4 space-y-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 justify-between">
        {/* Importance Segmented Control */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#6B6257] dark:text-[#A69F93]">গুরুত্ব:</span>
          <div className="inline-flex items-center p-1 rounded-lg bg-[#EFE8DA] dark:bg-[#2A2723] border border-[#DFD6C5] dark:border-[#38342E]">
            {(
              [
                { value: 'all', label: 'সব' },
                { value: 'highest', label: 'সর্বোচ্চ' },
                { value: 'medium', label: 'মাঝারি' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeImportance(opt.value)}
                aria-pressed={importance === opt.value}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  importance === opt.value
                    ? 'bg-[#2E7D67] text-[#FCF9F2] dark:bg-[#5FA892] dark:text-[#181715] shadow-xs'
                    : 'text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5]'
                }`}
              >
                {opt.label}
              </button>
            ))}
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
            placeholder="খুঁজুন: যেমন প্লাজমোডিয়াম, হাইপোগ্লোসাল, বেসোফিল, পিত্ত, MAT 24-25..."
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
            <span>সব ৫ অধ্যায়ে খুঁজুন</span>
          </label>
          <span className="tabular-nums font-medium text-[#2B2620] dark:text-[#E8E2D5]">
            দেখানো হচ্ছে {toBanglaDigits(matchedCount)}/{toBanglaDigits(totalInScope)} টাইপ
          </span>
        </div>
      </div>
    </section>
  );
};
