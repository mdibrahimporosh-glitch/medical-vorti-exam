import React, { useEffect, useState } from 'react';
import type { DiagramId } from '../../types/biology';

export type PinLetter = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

export interface DiagramPin {
  letter: PinLetter;
  /** Horizontal coordinate in percentage (0–100) over the 4:3 illustration */
  x: number;
  /** Vertical coordinate in percentage (0–100) over the 4:3 illustration */
  y: number;
  label: string;
  sublabel: string;
  color: string;
}

export interface IllustratedPlateConfig {
  src: string;
  alt: string;
  captionTitle: string;
  pins: DiagramPin[];
}

export const ILLUSTRATED_PLATES: Partial<Record<DiagramId, IllustratedPlateConfig>> = {
  plasmodium_cycle: {
    src: '/images/plasmodium_cycle.jpg',
    alt: 'Plasmodium দ্বি-পোষক জীবনচক্র — যকৃত, লোহিত রক্তকণিকা ও স্ত্রী Anopheles মশকীর বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'Plasmodium দ্বি-পোষক জীবনচক্র (যকৃত · RBC · স্ত্রী Anopheles)',
    pins: [
      {
        letter: 'A',
        x: 56,
        y: 20,
        label: 'স্পোরোজয়েট প্রবেশ',
        sublabel: 'মশকীর লালায় মাকু আকৃতির জীবাণু',
        color: '#d97706',
      },
      {
        letter: 'B',
        x: 24,
        y: 25,
        label: 'হেপাটিক সাইজোগনি',
        sublabel: 'মানব যকৃত (অযৌন · জ্বর নেই)',
        color: '#059669',
      },
      {
        letter: 'C',
        x: 26,
        y: 70,
        label: 'এরিথ্রোসাইটিক সাইজোগনি',
        sublabel: 'RBC বিদারণ · সাইজন্ট ও কাঁপুনিসহ জ্বর',
        color: '#dc2626',
      },
      {
        letter: 'D',
        x: 72,
        y: 47,
        label: 'গ্যামিটোগনি ও স্পোরোগনি',
        sublabel: 'স্ত্রী Anopheles (মুখ্য পোষক · যৌন)',
        color: '#0284c7',
      },
    ],
  },
  t2_phage_tmv: {
    src: '/images/t2_phage_tmv.jpg',
    alt: 'T2 ব্যাকটেরিওফাজ ও দণ্ডাকার TMV ভাইরাসের বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'T2 ব্যাকটেরিওফাজ (DNA) ও TMV (দণ্ডাকার RNA ভাইরাস)',
    pins: [
      {
        letter: 'A',
        x: 47,
        y: 18,
        label: 'প্রোটিন ক্যাপসিড (মাথা)',
        sublabel: 'বহুভুজাকার প্রোটিন আবরণ (T2 ফাজ)',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 39,
        y: 27,
        label: 'দ্বিসূত্রক DNA',
        sublabel: 'মাথার ভেতরে প্যাঁচানো নিউক্লিক অ্যাসিড',
        color: '#059669',
      },
      {
        letter: 'C',
        x: 39,
        y: 59,
        label: 'সংকোচনশীল লেজ ও কলার',
        sublabel: 'ফাঁপা নলাকার খাপ · ব্যাকটেরিয়ায় DNA প্রবেশ',
        color: '#d97706',
      },
      {
        letter: 'D',
        x: 56,
        y: 74,
        label: 'স্পর্শক তন্তু (৬টি) ও TMV',
        sublabel: 'পোষক কোষে সংযুক্তি · ডানে দণ্ডাকার RNA TMV',
        color: '#7c3aed',
      },
    ],
  },
  glycolysis_krebs: {
    src: '/images/glycolysis_krebs.jpg',
    alt: 'সাইটোপ্লাজমে গ্লাইকোলাইসিস ও মাইটোকন্ড্রিয়ায় ক্রেবস চক্র এবং ETC-এর বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'সবাত শ্বসন: গ্লাইকোলাইসিস, অ্যাসিটাইল CoA, ক্রেবস ও ETC',
    pins: [
      {
        letter: 'A',
        x: 17,
        y: 48,
        label: 'গ্লাইকোলাইসিস (সাইটোপ্লাজম)',
        sublabel: 'গ্লুকোজ → পাইরুভেট · O₂ লাগে না · বস: PFK',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 32,
        y: 47,
        label: 'অ্যাসিটাইল CoA (2C)',
        sublabel: 'গ্লাইকোলাইসিস ও ক্রেবস চক্রের সংযোগকারী যৌগ',
        color: '#d97706',
      },
      {
        letter: 'C',
        x: 64,
        y: 50,
        label: 'ক্রেবস চক্র (ম্যাট্রিক্স)',
        sublabel: 'মাইটোকন্ড্রিয়ার ম্যাট্রিক্সে TCA চক্র',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 74,
        y: 38,
        label: 'ETC (অন্তঃপর্দার ক্রিস্টি)',
        sublabel: 'অক্সিডেটিভ ফসফরাইলেশন · সর্বাধিক ATP',
        color: '#7c3aed',
      },
    ],
  },
  human_brain: {
    src: '/images/human_brain.jpg',
    alt: 'মানবমস্তিষ্কের লম্বচ্ছেদ — সেরেব্রাম, হাইপোথ্যালামাস, সেরেবেলাম ও মেডুলা অবলংগাটা',
    captionTitle: 'মানবমস্তিষ্কের লম্বচ্ছেদ (অগ্র, মধ্য ও পশ্চাৎ মস্তিষ্ক)',
    pins: [
      {
        letter: 'A',
        x: 45,
        y: 20,
        label: 'সেরেব্রাম (পার্শ্বীয় ভেন্ট্রিকল)',
        sublabel: 'বুদ্ধি, স্মৃতি, চিন্তা ও ঐচ্ছিক কাজ',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 44,
        y: 52,
        label: 'হাইপোথ্যালামাস ও পিটুইটারি',
        sublabel: '৩য় ভেন্ট্রিকল · ক্ষুধা, তৃষ্ণা, তাপমাত্রা ও আবেগ',
        color: '#d97706',
      },
      {
        letter: 'C',
        x: 70,
        y: 65,
        label: 'সেরেবেলাম (লঘুমস্তিষ্ক)',
        sublabel: 'দেহের ভারসাম্য ও ঐচ্ছিক পেশির সমন্বয়',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 60,
        y: 84,
        label: 'মেডুলা অবলংগাটা',
        sublabel: '৪র্থ ভেন্ট্রিকল · শ্বসন, হৃৎস্পন্দন ও পরিপাক',
        color: '#7c3aed',
      },
    ],
  },
  heart_valves_nodes: {
    src: '/images/heart_valves_nodes.jpg',
    alt: 'মানব হৃৎপিণ্ডের লম্বচ্ছেদ — ৪ প্রকোষ্ঠ, ট্রাইকাসপিড-বাইকাসপিড কপাটিকা ও SA-AV নোড',
    captionTitle: 'মানব হৃৎপিণ্ডের ৪ প্রকোষ্ঠ, কপাটিকা ও সংযোগী কলা (SA-AV নোড)',
    pins: [
      {
        letter: 'A',
        x: 36,
        y: 40,
        label: 'SA নোড (প্রাকৃতিক পেসমেকার)',
        sublabel: 'ডান অলিন্দের প্রাচীর · স্বয়ংক্রিয় উদ্দীপনা',
        color: '#d97706',
      },
      {
        letter: 'B',
        x: 41,
        y: 62,
        label: 'ট্রাইকাসপিড কপাটিকা (৩ কাস্প)',
        sublabel: 'ডান অলিন্দ ও ডান নিলয়ের মধ্যবর্তী',
        color: '#0284c7',
      },
      {
        letter: 'C',
        x: 62,
        y: 52,
        label: 'বাইকাসপিড / মাইট্রাল (২ কাস্প)',
        sublabel: 'বাম অলিন্দ ও বাম নিলয়ের মধ্যবর্তী',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 68,
        y: 74,
        label: 'বাম নিলয় (সবচেয়ে পুরু প্রাচীর)',
        sublabel: 'অক্সিজেনযুক্ত রক্ত মহাধমনিতে পাম্প করে',
        color: '#dc2626',
      },
    ],
  },
  villus_layers: {
    src: '/images/villus_layers.jpg',
    alt: 'ক্ষুদ্রান্ত্রের ভিলাস ও কেন্দ্রীয় ল্যাকটিয়েলের লম্বচ্ছেদ বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'ক্ষুদ্রান্ত্রের ভিলাস, কেন্দ্রীয় ল্যাকটিয়েল ও প্রাচীরের ৪ স্তর',
    pins: [
      {
        letter: 'A',
        x: 50,
        y: 9,
        label: 'ব্রাশ বর্ডার (মাইক্রোভিলাই)',
        sublabel: 'খাদ্য শোষণের ক্ষেত্রফল বহু গুণ বাড়ায়',
        color: '#059669',
      },
      {
        letter: 'B',
        x: 42,
        y: 28,
        label: 'গবলেট কোষ (মিউকাস)',
        sublabel: 'মিউকোসা স্তরে থাকে · সর্বাধিক বৃহদন্ত্রে',
        color: '#0284c7',
      },
      {
        letter: 'C',
        x: 50,
        y: 42,
        label: 'কেন্দ্রীয় ল্যাকটিয়েল নালি',
        sublabel: 'লসিকানালি · লিপিড/ফ্যাটি অ্যাসিড শোষণ করে',
        color: '#d97706',
      },
      {
        letter: 'D',
        x: 65,
        y: 86,
        label: 'অন্ত্রপ্রাচীরের ৪ স্তর (সে-পে-সা-মি)',
        sublabel: 'সেরোসা → পেশিস্তর → সাবমিউকোসা → মিউকোসা',
        color: '#7c3aed',
      },
    ],
  },
  // ================= Phase 2 Vintage Watercolor Plates =================
  fluid_mosaic_cell: {
    src: '/images/fluid_mosaic_cell.jpg',
    alt: 'কোষঝিল্লির ফ্লুইড মোজাইক মডেলের বৈজ্ঞানিক ইলাস্ট্রেশন — ফসফোলিপিড বাইলেয়ার, ইন্টিগ্রাল প্রোটিন, কোলেস্টেরল ও গ্লাইকোক্যালিক্স',
    captionTitle: 'কোষঝিল্লির ফ্লুইড মোজাইক মডেল (Singer & Nicolson, 1972)',
    pins: [
      {
        letter: 'A',
        x: 22,
        y: 32,
        label: 'গ্লাইকোক্যালিক্স',
        sublabel: 'শর্করা শিকল · কোষ শনাক্তকরণ ও রিসেপ্টর',
        color: '#7c3aed',
      },
      {
        letter: 'B',
        x: 18,
        y: 57,
        label: 'ফসফোলিপিড বাইলেয়ার',
        sublabel: 'পানিগ্রাহী মস্তক (বাইরে) + পানিবিকর্ষী লেজ (ভেতরে)',
        color: '#059669',
      },
      {
        letter: 'C',
        x: 49,
        y: 58,
        label: 'ইন্টিগ্রাল চ্যানেল প্রোটিন',
        sublabel: 'ঝিল্লি ভেদ করে আয়ন ও অণু পরিবহন করে',
        color: '#d97706',
      },
      {
        letter: 'D',
        x: 65,
        y: 64,
        label: 'কোলেস্টেরল',
        sublabel: 'প্রাণী কোষঝিল্লির তারল্য ও স্থিতিস্থাপকতা নিয়ন্ত্রণ',
        color: '#0284c7',
      },
    ],
  },
  dna_double_helix: {
    src: '/images/dna_double_helix.jpg',
    alt: 'ওয়াটসন ও ক্রিক DNA ডাবল হেলিক্স মডেলের বৈজ্ঞানিক ইলাস্ট্রেশন — সুগার-ফসফেট ব্যাকবোন ও পরিপূরক বেস জোড়',
    captionTitle: 'DNA ডাবল হেলিক্স (ব্যাস ২০ Å · ১ পূর্ণ ঘূর্ণন ৩৪ Å · ১০ জোড়া বেস)',
    pins: [
      {
        letter: 'A',
        x: 25,
        y: 35,
        label: 'সুগার-ফসফেট ব্যাকবোন',
        sublabel: 'বিপরীতমুখী 5′→3′ ও 3′→5′ ফসফোডাইএস্টার সূত্র',
        color: '#059669',
      },
      {
        letter: 'B',
        x: 50,
        y: 52,
        label: 'পরিপূরক নাইট্রোজেন বেস',
        sublabel: 'পিউরিন (A, G) ↔ পাইরিমিডিন (T, C) · চারগাফ সূত্র',
        color: '#0284c7',
      },
      {
        letter: 'C',
        x: 52,
        y: 42,
        label: 'হাইড্রোজেন বন্ধন',
        sublabel: 'A=T (২টি বন্ধন) এবং G≡C (৩টি বন্ধন)',
        color: '#dc2626',
      },
      {
        letter: 'D',
        x: 70,
        y: 28,
        label: '১টি পূর্ণ ঘূর্ণন ৩৪ Å',
        sublabel: '১০ জোড়া বেস · প্রতি ধাপের দূরত্ব ৩.৪ Å',
        color: '#7c3aed',
      },
    ],
  },
  ommatidium_eye: {
    src: '/images/ommatidium_eye.jpg',
    alt: 'ঘাসফড়িংয়ের পুঞ্জাক্ষির একক ওমাটিডিয়ামের লম্বচ্ছেদ বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'ঘাসফড়িংয়ের ওমাটিডিয়াম (অ্যাপোজিশন ও সুপারপজিশন দর্শন)',
    pins: [
      {
        letter: 'A',
        x: 50,
        y: 13,
        label: 'কর্নিয়া লেন্স',
        sublabel: 'ষড়ভুজাকার স্বচ্ছ আবরণ · ২টি কর্নিয়াজেন কোষ',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 50,
        y: 23,
        label: 'ক্রিস্টালাইন কোণ ও আইরিশ পিগমেন্ট',
        sublabel: '৪টি কোণকোষ · আলো নিয়ন্ত্রণে অ্যাপোজিশন/সুপারপজিশন',
        color: '#d97706',
      },
      {
        letter: 'C',
        x: 50,
        y: 50,
        label: 'র‍্যাবডোম ও রেটিনুলার কোষ',
        sublabel: '৭টি রেটিনুলার কোষ · আলো গ্রহণকারী দণ্ডাকার অংশ',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 50,
        y: 82,
        label: 'ভিত্তিঝিল্লি ও অপটিক স্নায়ুতন্তু',
        sublabel: 'প্রতিবিম্বের উদ্দীপনা মস্তিষ্কে প্রেরণ করে',
        color: '#7c3aed',
      },
    ],
  },
  rohu_venous_heart: {
    src: '/images/rohu_venous_heart.jpg',
    alt: 'রুই মাছের ২-প্রকোষ্ঠবিশিষ্ট ভেনাস হার্ট ও ৪ জোড়া ফুলকার বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'রুই মাছের ভেনাস হার্ট (২ প্রকোষ্ঠ · শুধু CO₂ রক্ত) ও ৪ জোড়া ফুলকা',
    pins: [
      {
        letter: 'A',
        x: 57,
        y: 44,
        label: 'সাইনাস ভেনোসাস ও অ্যাট্রিয়াম',
        sublabel: 'সারা দেহ থেকে কেবল CO₂-যুক্ত রক্ত গ্রহণ করে',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 55,
        y: 53,
        label: 'পুরু পেশল ভেন্ট্রিকল',
        sublabel: '২ প্রকোষ্ঠ ভেনাস হার্ট · এক-চক্রী রক্ত পাম্প',
        color: '#dc2626',
      },
      {
        letter: 'C',
        x: 44,
        y: 50,
        label: 'বাল্বাস আর্টারিওসাস',
        sublabel: 'স্থিতিস্থাপক অংশ · প্রকৃত প্রকোষ্ঠ নয়',
        color: '#d97706',
      },
      {
        letter: 'D',
        x: 26,
        y: 51,
        label: '৪ জোড়া ফুলকা',
        sublabel: 'কাউন্টার-কারেন্ট প্রবাহে >৮০% O₂ গ্রহণ',
        color: '#059669',
      },
    ],
  },
  haversian_bone_system: {
    src: '/images/haversian_bone_system.jpg',
    alt: 'স্তন্যপায়ীর নিরেট অস্থির হ্যাভারসিয়ান তন্ত্র বা অস্টিওনের প্রস্থচ্ছেদ বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'নিরেট অস্থির হ্যাভারসিয়ান তন্ত্র (অস্টিওন) ও ভলকম্যানস নালি',
    pins: [
      {
        letter: 'A',
        x: 48,
        y: 50,
        label: 'কেন্দ্রীয় হ্যাভারসিয়ান নালি',
        sublabel: 'ধমনি, শিরা ও স্নায়ু বহনকারী কেন্দ্রীয় নালি',
        color: '#dc2626',
      },
      {
        letter: 'B',
        x: 32,
        y: 32,
        label: 'সমকেন্দ্রিক ল্যামেলি',
        sublabel: '৬০% অজৈব (Ca-ফসফেট) ও ৪০% জৈব (কোলাজেন)',
        color: '#d97706',
      },
      {
        letter: 'C',
        x: 35,
        y: 62,
        label: 'ল্যাকুনা, অস্টিওসাইট ও ক্যানালিকুলি',
        sublabel: 'অস্থিকোষগুলোর মধ্যে সূক্ষ্ম পুষ্টি সংযোগ',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 75,
        y: 50,
        label: 'ভলকম্যানস নালি',
        sublabel: 'দুটি হ্যাভারসিয়ান নালির আড়াআড়ি সংযোগকারী নালি',
        color: '#0284c7',
      },
    ],
  },
  sarcomere_muscle: {
    src: '/images/sarcomere_muscle.jpg',
    alt: 'কঙ্কাল পেশির সারকোমিয়ার, Z-রেখা, অ্যাক্টিন ও মায়োসিন ফিলামেন্টের বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'পেশি সংকোচনের একক সারকোমিয়ার (Z-রেখা · অ্যাক্টিন · মায়োসিন · H-জোন)',
    pins: [
      {
        letter: 'A',
        x: 12,
        y: 50,
        label: 'Z-রেখা / Z-ডিস্ক',
        sublabel: 'পরপর দুটি Z-রেখার মধ্যবর্তী অংশ = ১ সারকোমিয়ার',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 21,
        y: 37,
        label: 'পাতলা অ্যাক্টিন ফিলামেন্ট (I-ব্যান্ড)',
        sublabel: 'সংকোচনের সময় I-ব্যান্ডের দৈর্ঘ্য ছোট হয়',
        color: '#059669',
      },
      {
        letter: 'C',
        x: 35,
        y: 48,
        label: 'পুরু মায়োসিন ও ক্রস-ব্রিজ (A-ব্যান্ড)',
        sublabel: 'সংকোচনে A-ব্যান্ডের দৈর্ঘ্য অপরিবর্তিত থাকে',
        color: '#dc2626',
      },
      {
        letter: 'D',
        x: 50,
        y: 45,
        label: 'M-রেখা ও H-জোন',
        sublabel: 'সংকোচনে H-জোন ছোট হয়ে প্রায় অদৃশ্য হয়',
        color: '#7c3aed',
      },
    ],
  },
  coelom_types: {
    src: '/images/coelom_types.jpg',
    alt: 'প্রাণীদের তিন ধরনের সিলোম — অ্যাসিলোমেট, সিউডোসিলোমেট ও ইউসিলোমেটের তুলনামূলক প্রস্থচ্ছেদ',
    captionTitle: 'তিন ধরনের সিলোম: অ্যাসিলোমেট · সিউডোসিলোমেট · ইউসিলোমেট',
    pins: [
      {
        letter: 'A',
        x: 18,
        y: 50,
        label: 'অ্যাসিলোমেট',
        sublabel: 'সিলোমবিহীন (মেসেনকাইম পূর্ণ) · Platyhelminthes',
        color: '#dc2626',
      },
      {
        letter: 'B',
        x: 50,
        y: 50,
        label: 'সিউডোসিলোমেট',
        sublabel: 'অপ্রকৃত সিলোম (পেরিটোনিয়ামহীন) · Nematoda ও Rotifera',
        color: '#d97706',
      },
      {
        letter: 'C',
        x: 82,
        y: 50,
        label: 'ইউসিলোমেট',
        sublabel: 'প্রকৃত সিলোম · Mollusca থেকে Chordata পর্যন্ত',
        color: '#059669',
      },
      {
        letter: 'D',
        x: 82,
        y: 62,
        label: 'পেরিটোনিয়াম ও পৌষ্টিকনালী',
        sublabel: 'মেসোডার্ম থেকে সৃষ্ট পেরিটোনিয়াম পর্দায় আবৃত',
        color: '#0284c7',
      },
    ],
  },
  chordata_classes: {
    src: '/images/chordata_classes.jpg',
    alt: 'ভার্টিব্রাটার ৪ প্রধান শ্রেণি — হাঙর, ব্যাঙ, পাখি ও স্তন্যপায়ীর তুলনামূলক বৈজ্ঞানিক ইলাস্ট্রেশন',
    captionTitle: 'ভার্টিব্রাটার প্রধান শ্রেণি: Chondrichthyes · Amphibia · Aves · Mammalia',
    pins: [
      {
        letter: 'A',
        x: 26,
        y: 26,
        label: 'Chondrichthyes (হাঙর)',
        sublabel: 'প্ল্যাকয়েড আঁইশ · ৫–৭ উন্মুক্ত ফুলকা · হেটারোসার্কাল',
        color: '#0284c7',
      },
      {
        letter: 'B',
        x: 74,
        y: 26,
        label: 'Amphibia (ব্যাঙ)',
        sublabel: '৩ প্রকোষ্ঠ হৃৎপিণ্ড · নগ্ন ত্বক · সামনে ৪, পেছনে ৫ আঙুল',
        color: '#059669',
      },
      {
        letter: 'C',
        x: 29,
        y: 71,
        label: 'Aves (পাখি)',
        sublabel: 'পালক · বায়ুপূর্ণ ফাঁপা অস্থি · ৪ প্রকোষ্ঠ · উষ্ণরক্ত',
        color: '#d97706',
      },
      {
        letter: 'D',
        x: 73,
        y: 73,
        label: 'Mammalia (বাঘ / মানুষ)',
        sublabel: 'লোম · ডায়াফ্রাম · নিউক্লিয়াসবিহীন RBC (ব্যতিক্রম উট/লামা)',
        color: '#dc2626',
      },
    ],
  },
};

interface IllustratedPlateProps {
  config: IllustratedPlateConfig;
  hideLabels: boolean;
  quizPartLetter?: PinLetter;
  fallback: React.ReactNode;
}

export const IllustratedPlate: React.FC<IllustratedPlateProps> = ({
  config,
  hideLabels,
  quizPartLetter,
  fallback,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [activePin, setActivePin] = useState<PinLetter | null>(null);
  const [revealedPins, setRevealedPins] = useState<Record<string, boolean>>({});

  // Reset per-pin self-test reveals whenever hideLabels toggles
  useEffect(() => {
    setRevealedPins({});
  }, [hideLabels, config.src]);

  if (imgFailed) {
    return <>{fallback}</>;
  }

  const isQuizMode = Boolean(quizPartLetter);

  const toggleRevealPin = (letter: PinLetter) => {
    if (!hideLabels || isQuizMode) {
      setActivePin((prev) => (prev === letter ? null : letter));
      return;
    }
    setRevealedPins((prev) => ({ ...prev, [letter]: !prev[letter] }));
    setActivePin(letter);
  };

  return (
    <div className="flex flex-col">
      {/* Vintage Cream Illustration Frame (softened in Dark Mode to prevent glare) */}
      <div className="relative aspect-[4/3] w-full bg-[#FAF8F2] dark:bg-[#EAE4D7] overflow-hidden select-none">
        <img
          src={config.src}
          alt={config.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain block dark:brightness-95 dark:contrast-[0.98] transition-[filter]"
        />

        {/* Interactive A, B, C, D Pin Markers */}
        {config.pins.map((pin) => {
          const isQuizTarget = quizPartLetter === pin.letter;
          const isActive = activePin === pin.letter;

          return (
            <button
              key={pin.letter}
              type="button"
              onClick={() => toggleRevealPin(pin.letter)}
              onMouseEnter={() => setActivePin(pin.letter)}
              onMouseLeave={() => setActivePin(null)}
              aria-label={
                isQuizTarget
                  ? 'শনাক্তকরণ অংশ (?)'
                  : hideLabels
                    ? `অংশ ${pin.letter} — উত্তর দেখতে ক্লিক করুন`
                    : `${pin.letter}: ${pin.label}`
              }
              style={{
                left: `${pin.x}%`,
                top: `${pin.y}%`,
                backgroundColor: isQuizTarget ? '#D9A05B' : pin.color,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full font-mono font-bold shadow-md transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B2620] ${
                isQuizTarget
                  ? 'w-8 h-8 text-base text-[#181715] ring-4 ring-[#D9A05B]/45 border-2 border-[#FAF8F2] scale-110 z-20'
                  : isActive
                    ? 'w-7 h-7 text-xs text-white border-2 border-[#FAF8F2] scale-115 z-20 ring-2 ring-[#2B2620]/20'
                    : 'w-6 h-6 text-[11px] text-white border-[1.8px] border-[#FAF8F2] hover:scale-110 z-10'
              }`}
            >
              {isQuizTarget ? '?' : pin.letter}
            </button>
          );
        })}
      </div>

      {/* Clean Bangla Pin Legend Panel (hidden in active Quiz Mode until answered) */}
      {!isQuizMode && (
        <div className="border-t border-[#DFD6C5] dark:border-[#CFC7B6] bg-[#EFE8DA] dark:bg-[#E2DBCC] px-3 py-2.5 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#6B6257]">
            <span className="truncate">{config.captionTitle}</span>
            {hideLabels && (
              <span className="text-[#2E7D67] shrink-0">পিন ক্লিক করে উত্তর মেলাও</span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {config.pins.map((pin) => {
              const isHiddenForPin = hideLabels && !revealedPins[pin.letter];
              const isHighlighted = activePin === pin.letter;

              return (
                <button
                  key={pin.letter}
                  type="button"
                  onClick={() => toggleRevealPin(pin.letter)}
                  onMouseEnter={() => setActivePin(pin.letter)}
                  onMouseLeave={() => setActivePin(null)}
                  className={`text-left flex items-start gap-2 rounded-lg px-2 py-1.5 border transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FCF9F2] dark:bg-[#EAE4D7] border-[#8C6D3F] shadow-xs'
                      : 'bg-[#FCF9F2]/85 dark:bg-[#EAE4D7]/90 border-[#DFD6C5] dark:border-[#CFC7B6] hover:border-[#8C6D3F]'
                  }`}
                >
                  <span
                    style={{ backgroundColor: pin.color }}
                    className="w-5 h-5 rounded-full text-white font-mono text-[10.5px] font-bold flex items-center justify-center shrink-0 mt-0.5"
                  >
                    {pin.letter}
                  </span>
                  <span className="min-w-0 leading-snug">
                    {isHiddenForPin ? (
                      <span className="block text-xs font-semibold text-[#6B6257]">
                        ??? (মনে করো · ক্লিক করে দেখো)
                      </span>
                    ) : (
                      <>
                        <span className="block text-xs font-bold text-[#2B2620]">
                          {pin.label}
                        </span>
                        <span className="block text-[10.5px] text-[#6B6257] mt-0.5">
                          {pin.sublabel}
                        </span>
                      </>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
