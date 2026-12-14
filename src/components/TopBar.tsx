import React, { useEffect, useRef, useState } from 'react';
import { Moon, RotateCcw, Sun, Volume2, VolumeX } from 'lucide-react';
import { formatScore, toBanglaDigits } from '../utils/quizEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  totalPracticed: number;
  masteredCount: number;
  totalTypes: number;
  netScore: number;
  theme: 'dark' | 'light';
  soundEnabled: boolean;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onResetProgress: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  totalPracticed,
  masteredCount,
  totalTypes,
  netScore,
  theme,
  soundEnabled,
  onToggleTheme,
  onToggleSound,
  onResetProgress,
}) => {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      const delta = currentY - lastScrollYRef.current;

      if (currentY <= 80) {
        setIsHidden(false);
      } else if (delta > 4) {
        setIsHidden(true);
      } else if (delta < -4) {
        setIsHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const headerHidden = isHidden && !confirmingReset;

  return (
    <header
      data-testid="sticky-header"
      data-hidden={headerHidden ? 'true' : 'false'}
      className={`sticky top-0 z-30 border-b border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2]/94 dark:bg-[#181715]/94 backdrop-blur-md transition-transform duration-300 ease-out will-change-transform ${
        headerHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-12 py-2 flex flex-nowrap items-center justify-between gap-2 sm:gap-3">
        {/* Zone 1: Brand Title (strictly single line) */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 border border-[#2E7D67]/30 dark:border-[#5FA892]/35 flex items-center justify-center shrink-0">
            <span className="font-mono font-bold text-xs text-[#2E7D67] dark:text-[#5FA892]">
              M1
            </span>
          </div>
          <h1 className="text-sm sm:text-[15px] font-bold tracking-tight text-[#2B2620] dark:text-[#E8E2D5] truncate">
            মেডিকেল জীববিজ্ঞান — ফেজ ১ (শীর্ষ ৫ অধ্যায়)
          </h1>
        </div>

        {/* Zone 2: Live Progress Metadata (single line, unboxed) */}
        <div
          className="hidden md:flex items-center gap-2 text-xs text-[#6B6257] dark:text-[#A69F93] tabular-nums whitespace-nowrap shrink-0"
          data-testid="live-progress-summary"
        >
          <span>
            অনুশীলন{' '}
            <strong className="font-semibold text-[#2B2620] dark:text-[#E8E2D5]">
              {toBanglaDigits(totalPracticed)}
            </strong>
          </span>
          <span aria-hidden="true" className="text-[#C7B9A5] dark:text-[#524C44]">
            ·
          </span>
          <span>
            <strong className="font-semibold text-[#2E7D67] dark:text-[#5FA892]">
              {toBanglaDigits(masteredCount)}/{toBanglaDigits(totalTypes)}
            </strong>{' '}
            টাইপ
          </span>
          <span aria-hidden="true" className="hidden lg:inline text-[#C7B9A5] dark:text-[#524C44]">
            ·
          </span>
          <span className="hidden lg:inline font-mono text-[11.5px] font-semibold text-[#8C6D3F] dark:text-[#C7B189]">
            স্কোর {formatScore(netScore)}
          </span>
        </div>

        {/* Compact Mobile Progress Counter */}
        <div
          className="flex md:hidden items-center gap-1.5 text-[11px] text-[#6B6257] dark:text-[#A69F93] tabular-nums whitespace-nowrap shrink-0"
          aria-label={`মোট অনুশীলন ${toBanglaDigits(totalPracticed)}, ${toBanglaDigits(masteredCount)}/${toBanglaDigits(totalTypes)} টাইপ`}
        >
          <strong className="font-semibold text-[#2E7D67] dark:text-[#5FA892]">
            {toBanglaDigits(masteredCount)}/{toBanglaDigits(totalTypes)}
          </strong>
        </div>

        {/* Zone 3: Compact Single-Line Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <PWAInstallButton />
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'সাউন্ড বন্ধ করুন' : 'সাউন্ড চালু করুন'}
            aria-pressed={soundEnabled}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border border-[#DFD6C5] dark:border-[#38342E] bg-[#EFE8DA] dark:bg-[#2A2723] text-[#2B2620] dark:text-[#E8E2D5] hover:border-[#2E7D67]/50 dark:hover:border-[#5FA892]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="w-3.5 h-3.5 text-[#2E7D67] dark:text-[#5FA892] shrink-0" />
            ) : (
              <VolumeX className="w-3.5 h-3.5 text-[#6B6257] dark:text-[#A69F93] shrink-0" />
            )}
            <span className="hidden sm:inline">সাউন্ড</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'পেপার মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border border-[#DFD6C5] dark:border-[#38342E] bg-[#EFE8DA] dark:bg-[#2A2723] text-[#2B2620] dark:text-[#E8E2D5] hover:border-[#B4691E]/50 dark:hover:border-[#D9A05B]/60 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#D9A05B] shrink-0" />
                <span className="hidden sm:inline">পেপার মোড</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#6B6257] shrink-0" />
                <span className="hidden sm:inline">ডার্ক মোড</span>
              </>
            )}
          </button>

          {confirmingReset ? (
            <div className="flex items-center gap-1 bg-[#B84A42]/10 dark:bg-[#D4726A]/10 border border-[#B84A42]/35 dark:border-[#D4726A]/35 rounded-lg px-1.5 py-0.5 shrink-0">
              <span className="text-[11px] font-medium text-[#B84A42] dark:text-[#D4726A] whitespace-nowrap">
                রিসেট?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmingReset(false);
                }}
                className="px-1.5 py-0.5 rounded bg-[#B84A42] dark:bg-[#D4726A] text-[#FCF9F2] dark:text-[#181715] text-[11px] font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                হ্যাঁ
              </button>
              <button
                type="button"
                onClick={() => setConfirmingReset(false)}
                className="px-1.5 py-0.5 rounded bg-[#EFE8DA] dark:bg-[#2A2723] text-[#2B2620] dark:text-[#E8E2D5] text-[11px] font-medium hover:opacity-90 cursor-pointer whitespace-nowrap"
              >
                না
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmingReset(true)}
              aria-label="প্রোগ্রেস রিসেট করুন"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border border-[#DFD6C5] dark:border-[#38342E] bg-[#EFE8DA] dark:bg-[#2A2723] text-[#6B6257] dark:text-[#A69F93] hover:border-[#B84A42]/50 dark:hover:border-[#D4726A]/50 hover:text-[#B84A42] dark:hover:text-[#D4726A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden lg:inline">রিসেট</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
