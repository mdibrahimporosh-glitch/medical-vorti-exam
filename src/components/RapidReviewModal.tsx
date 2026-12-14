import React, { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { RAPID_REVIEW_TABS } from '../data/rapidReview';
import type { RapidReviewTabId } from '../types/biology';
import { toBanglaDigits } from '../utils/quizEngine';

interface RapidReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RapidReviewModal: React.FC<RapidReviewModalProps> = ({ isOpen, onClose }) => {
  const [activeTabId, setActiveTabId] = useState<RapidReviewTabId>('nicknames');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const activeTab = useMemo(
    () => RAPID_REVIEW_TABS.find((t) => t.id === activeTabId) ?? RAPID_REVIEW_TABS[0],
    [activeTabId],
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleEntries = useMemo(() => {
    if (!normalizedQuery) {
      return activeTab.entries.map((entry) => ({
        ...entry,
        tabLabel: activeTab.shortLabel,
      }));
    }
    // Search across all 6 golden sheet tabs when user types a query
    const matched: Array<{ term: string; detail: string; tag?: string; tabLabel: string }> = [];
    for (const tab of RAPID_REVIEW_TABS) {
      for (const entry of tab.entries) {
        const hay = `${entry.term} ${entry.detail} ${entry.tag ?? ''} ${tab.label}`.toLowerCase();
        if (hay.includes(normalizedQuery)) {
          matched.push({ ...entry, tabLabel: tab.shortLabel });
        }
      }
    }
    return matched;
  }, [activeTab, normalizedQuery]);

  const totalEntriesCount = useMemo(
    () => RAPID_REVIEW_TABS.reduce((sum, tab) => sum + tab.entries.length, 0),
    [],
  );

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Rapid Review গোল্ডেন শিট"
      data-testid="rapid-review-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/80 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#DFD6C5] dark:border-[#38342E] bg-[#EFE8DA]/75 dark:bg-[#2A2723]/80 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-bold text-[#2B2620] dark:text-[#E8E2D5] truncate">
              ⚡ Rapid Review গোল্ডেন শিট (Final Touch ২০২৬)
            </h2>
            <p className="text-xs text-[#6B6257] dark:text-[#A69F93]">
              ৬টি গোল্ডেন ট্যাব · {toBanglaDigits(totalEntriesCount)}টি পরীক্ষায় কমন ফ্যাক্ট — ঘুমের আগে ১০ মিনিটে রিভিশন
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="গোল্ডেন শিট বন্ধ করুন"
            className="p-2 rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search + 6 Tabs */}
        <div className="px-4 sm:px-5 pt-3.5 pb-3 border-b border-[#DFD6C5]/80 dark:border-[#38342E] space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B6257] dark:text-[#A69F93] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="সব ৬ ট্যাবে খুঁজুন: যেমন রবিনহুড, টনোপ্লাস্ট, pH, Rennin, Troponin, 686..."
              aria-label="Rapid Review গোল্ডেন শিটে খুঁজুন"
              className="w-full pl-9 pr-9 py-2 rounded-xl text-sm bg-[#EFE8DA]/75 dark:bg-[#2A2723] border border-[#DFD6C5] dark:border-[#38342E] text-[#2B2620] dark:text-[#E8E2D5] placeholder:text-[#6B6257]/75 dark:placeholder:text-[#A69F93]/75 focus:outline-none focus:border-[#2E7D67] dark:focus:border-[#5FA892]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="সার্চ মুছুন"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Rapid Review ক্যাটাগরি"
            className="flex flex-wrap items-center gap-1.5"
          >
            {RAPID_REVIEW_TABS.map((tab, idx) => {
              const isActive = !normalizedQuery && tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setQuery('');
                    setActiveTabId(tab.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#2E7D67] text-[#FCF9F2] border-[#2E7D67] dark:bg-[#5FA892] dark:text-[#181715] dark:border-[#5FA892]'
                      : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5]'
                  }`}
                >
                  {toBanglaDigits(idx + 1)}. {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-4 sm:px-5 py-4 space-y-3 bg-[#F5F0E6]/60 dark:bg-[#181715]/60">
          <div className="flex items-center justify-between gap-2 text-xs text-[#6B6257] dark:text-[#A69F93]">
            <span>
              {normalizedQuery
                ? `সার্চ ফলাফল (সব ৬ ট্যাব জুড়ে): "${query.trim()}"`
                : activeTab.subtitle}
            </span>
            <span className="font-mono font-semibold text-[#2E7D67] dark:text-[#5FA892] shrink-0">
              {toBanglaDigits(visibleEntries.length)}টি তথ্য
            </span>
          </div>

          {visibleEntries.length === 0 ? (
            <div className="rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-6 text-center text-sm text-[#6B6257] dark:text-[#A69F93]">
              কোনো তথ্য পাওয়া যায়নি। অন্য শব্দ লিখে খুঁজুন।
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {visibleEntries.map((item, idx) => (
                <div
                  key={`${item.term}-${idx}`}
                  className="rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-3.5 space-y-1"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#2E7D67] dark:text-[#5FA892] leading-snug">
                      {item.term}
                    </h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-[#EFE8DA] dark:bg-[#2A2723] text-[#8C6D3F] dark:text-[#C7B189] shrink-0">
                      {normalizedQuery ? item.tabLabel : (item.tag ?? activeTab.shortLabel)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.7]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
