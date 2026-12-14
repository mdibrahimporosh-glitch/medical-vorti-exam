import type { ChapterMeta, MemoryStrategy } from '../types/biology';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch1',
    rank: 1,
    rankBn: '#১',
    title: 'অণুজীব',
    shortTitle: '#১ অণুজীব (৬১ প্রশ্ন)',
    paperInfo: '১ম পত্র, অধ্যায় ৪',
    questionCount: 61,
    questionCountBn: '৬১',
    typeCount: 7,
    typeCountBn: '৭টি টাইপ',
    recentYearsSummary: 'MAT+DAT-25-26 (৪টি), 24-25 (২টি), 23-24 (৫টি), 22-23 (৩টি)',
  },
  {
    id: 'ch2',
    rank: 2,
    rankBn: '#২',
    title: 'উদ্ভিদ শরীরতত্ত্ব',
    shortTitle: '#২ উদ্ভিদ শরীরতত্ত্ব (৫৯ প্রশ্ন)',
    paperInfo: '১ম পত্র, অধ্যায় ৯',
    questionCount: 59,
    questionCountBn: '৫৯',
    typeCount: 7,
    typeCountBn: '৭টি টাইপ',
    recentYearsSummary: 'MAT+DAT-25-26 (৩টি), 24-25 (১টি), 22-23 (২টি), 21-22 (৫টি)',
  },
  {
    id: 'ch3',
    rank: 3,
    rankBn: '#৩',
    title: 'সমন্বয় ও নিয়ন্ত্রণ',
    shortTitle: '#৩ সমন্বয় ও নিয়ন্ত্রণ (৫৫ প্রশ্ন)',
    paperInfo: '২য় পত্র, অধ্যায় ৮',
    questionCount: 55,
    questionCountBn: '৫৫',
    typeCount: 6,
    typeCountBn: '৬টি টাইপ',
    recentYearsSummary: 'MAT+DAT-25-26 (১টি), 24-25 (৫টি), 20-21 (২টি), 19-20 (২টি)',
  },
  {
    id: 'ch4',
    rank: 4,
    rankBn: '#৪',
    title: 'রক্ত সঞ্চালন',
    shortTitle: '#৪ রক্ত সঞ্চালন (৫৪ প্রশ্ন)',
    paperInfo: '২য় পত্র, অধ্যায় ৪',
    questionCount: 54,
    questionCountBn: '৫৪',
    typeCount: 7,
    typeCountBn: '৭টি টাইপ',
    recentYearsSummary: 'MAT+DAT-25-26 (১টি), MAT 25-26 (১টি), 24-25 (৩টি), 23-24 (১টি)',
  },
  {
    id: 'ch5',
    rank: 5,
    rankBn: '#৫',
    title: 'পরিপাক ও শোষণ',
    shortTitle: '#৫ পরিপাক ও শোষণ (৪৯ প্রশ্ন)',
    paperInfo: '২য় পত্র, অধ্যায় ৩',
    questionCount: 49,
    questionCountBn: '৪৯',
    typeCount: 7,
    typeCountBn: '৭টি টাইপ',
    recentYearsSummary: 'MAT+DAT-25-26 (৪টি), MAT 25-26 (১টি), 24-25 (২টি), 23-24 (৩টি)',
  },
];

export const MEMORY_STRATEGY_META: Record<
  MemoryStrategy,
  {
    badgeLabel: string;
    filterLabel: string;
    shortTag: string;
    accentClass: string;
    surfaceClass: string;
  }
> = {
  rhyme: {
    badgeLabel: '🎵 মজার ছন্দ (লম্বা তালিকা)',
    filterLabel: '🎵 ছন্দ',
    shortTag: 'মজার ছন্দ',
    accentClass: 'text-[#B4691E] dark:text-[#D9A05B]',
    surfaceClass: 'bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 border-[#B4691E]/25 dark:border-[#D9A05B]/30',
  },
  logic: {
    badgeLabel: '🧠 ১-লাইনের লজিক',
    filterLabel: '🧠 লজিক',
    shortTag: '১-লাইনের লজিক',
    accentClass: 'text-[#2E7D67] dark:text-[#5FA892]',
    surfaceClass: 'bg-[#2E7D67]/[0.08] dark:bg-[#5FA892]/10 border-[#2E7D67]/25 dark:border-[#5FA892]/30',
  },
  visual: {
    badgeLabel: '🖼️ ভিজ্যুয়াল চিত্র ম্যাপ',
    filterLabel: '🖼️ চিত্র',
    shortTag: 'চিত্র ম্যাপ',
    accentClass: 'text-[#2E7D67] dark:text-[#5FA892]',
    surfaceClass: 'bg-[#2E7D67]/[0.08] dark:bg-[#5FA892]/10 border-[#2E7D67]/25 dark:border-[#5FA892]/30',
  },
  table: {
    badgeLabel: '📊 তুলনামূলক ছক',
    filterLabel: '📊 ছক',
    shortTag: 'তুলনামূলক ছক',
    accentClass: 'text-[#8C6D3F] dark:text-[#C7B189]',
    surfaceClass: 'bg-[#8C6D3F]/[0.08] dark:bg-[#C7B189]/10 border-[#8C6D3F]/25 dark:border-[#C7B189]/30',
  },
  fact: {
    badgeLabel: '⚡ ডিরেক্ট গোল্ডেন ফ্যাক্ট',
    filterLabel: '⚡ ফ্যাক্ট',
    shortTag: 'গোল্ডেন ফ্যাক্ট',
    accentClass: 'text-[#B4691E] dark:text-[#D9A05B]',
    surfaceClass: 'bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 border-[#B4691E]/25 dark:border-[#D9A05B]/30',
  },
};
