import React, { useState } from 'react';
import { X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  // Hide completely when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  // Chromium / Android / Desktop native install prompt
  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => {
          void install();
        }}
        data-testid="pwa-install-btn"
        aria-label="অফলাইন অ্যাপ হিসেবে ইনস্টল করুন"
        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border border-[#2E7D67]/45 dark:border-[#5FA892]/45 bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 text-[#2E7D67] dark:text-[#5FA892] hover:bg-[#2E7D67]/20 dark:hover:bg-[#5FA892]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <span aria-hidden="true">📲</span>
        <span>অফলাইন ইনস্টল</span>
      </button>
    );
  }

  // iOS Safari fallback instructions (beforeinstallprompt is not supported by WebKit)
  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          data-testid="pwa-install-ios-btn"
          aria-label="iPhone বা iPad-এ অফলাইন ইনস্টল করুন"
          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold border border-[#2E7D67]/45 dark:border-[#5FA892]/45 bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 text-[#2E7D67] dark:text-[#5FA892] hover:bg-[#2E7D67]/20 dark:hover:bg-[#5FA892]/25 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span aria-hidden="true">📲</span>
          <span className="hidden sm:inline">অফলাইন ইনস্টল</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="iPhone বা iPad-এ অফলাইন ইনস্টল নির্দেশিকা"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#181715]/75 backdrop-blur-sm p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] p-5 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-bold text-[#2B2620] dark:text-[#E8E2D5]">
                  📲 হোম স্ক্রিনে অফলাইন ইনস্টল
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="বন্ধ করুন"
                  className="p-1 rounded-lg text-[#6B6257] dark:text-[#A69F93] hover:bg-[#EFE8DA] dark:hover:bg-[#2A2723] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="mt-3 space-y-2 text-sm leading-[1.75] text-[#2B2620] dark:text-[#E8E2D5] list-decimal list-inside">
                <li>
                  Safari-এর নিচের <strong>Share (শেয়ার)</strong> আইকনে ট্যাপ করো।
                </li>
                <li>
                  নিচে স্ক্রল করে <strong>Add to Home Screen</strong> নির্বাচন করো।
                </li>
                <li>
                  উপরের <strong>Add</strong> চাপলেই ইন্টারনেট ছাড়া পুরো অ্যাপটি চলবে।
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-xl bg-[#2E7D67] dark:bg-[#5FA892] py-2 text-sm font-semibold text-[#FCF9F2] dark:text-[#181715] hover:opacity-90 cursor-pointer"
              >
                বুঝেছি
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
