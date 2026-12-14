import type { MasterType } from '../types/biology';

export const TYPES_CH10: MasterType[] = [
  {
    id: 'ch10_t1',
    chapterId: 'ch10',
    typeNumber: 1,
    title: 'প্রতিসাম্যতা, সিলোম (৩ ধরন) ও দ্বিপদ নামকরণ (ICZN)',
    importance: 'highest',
    questionCount: 7,
    questionCountBn: '৭ বার',
    recentYears: ['MAT 25-26', 'MAT 24-25', 'MAT 22-23'],
    memoryStrategy: 'table',
    memoryHeadline: 'সিলোম ক্রম: অ্যাসিলোমেট (P-C-P) → সিউডো (Nematoda) → ইউসিলোমেট (Mollusca–Chordata)!',
    memoryContent:
      'শ্রেণিবিন্যাসের মূল ভিত্তি: প্রতিসাম্যতা (অপ্রতিসম, গোলীয়, অরীয়, দ্বি-অরীয়, দ্বিপার্শ্বীয়), ভ্রূণস্তর (দ্বিস্তরী বনাম ত্রিস্তরী) এবং সিলোম (পেরিটোনিয়াম আবৃত প্রকৃত দেহগহ্বর)। ক্যারোলাস লিনিয়াস ১৭৫৮ সালে Systema Naturae-এর ১০ম সংস্করণে দ্বিপদ নামকরণ প্রতিষ্ঠা করেন।',
    quickSummary: [
      'প্রতিসাম্যতা: অপ্রতিসম = স্পঞ্জ (Cliona), আপেল শামুক (Pila); গোলীয় = Volvox, Radiolaria; অরীয় = Hydra, জেলিফিশ, সী-অ্যানিমোন; দ্বি-অরীয় = Ceoloplana (Ctenophora); দ্বিপার্শ্বীয় = প্রজাপতি, ব্যাঙ, মানুষ।',
      'অ্যাসিলোমেট (সিলোমবিহীন): Porifera, Cnidaria, Platyhelminthes।',
      'সিউডোসিলোমেট (অপ্রকৃত সিলোম): Nematoda ও Rotifera।',
      'ইউসিলোমেট (প্রকৃত সিলোম — মেসোডার্মাল পেরিটোনিয়াম আবৃত): Mollusca, Annelida, Arthropoda, Echinodermata, Chordata।',
    ],
    nctbBasics: [
      'শ্রেণিবিন্যাসের ৭টি বাধ্যতামূলক ধাপ (ট্যাক্সন): Kingdom → Phylum → Class → Order → Family → Genus → Species (প্রজাতি = মূল একক)।',
      'ICZN = International Commission on Zoological Nomenclature; দ্বিপদ নাম ল্যাটিন ভাষায় ও ইটালিক/আন্ডারলাইন করে লিখতে হয়।',
      'ত্রিপদ নামকরণ (উপপ্রজাতিসহ) প্রবর্তন করেন বিজ্ঞানী স্লেগেল; যেমন নীলনদের কুমির বা গৃহচড়ুই Passer domesticus niloticus।',
      'খণ্ডকায়ন (Metamerism): সমখণ্ডকায়ন = কেঁচো (Annelida); অসমখণ্ডকায়ন = পতঙ্গ (Arthropoda) ও কর্ডাটা।',
    ],
    comparisonTable: {
      headers: ['সিলোম / প্রতিসাম্যতার ধরন', 'মূল বৈশিষ্ট্য', 'মেডিকেল কমন উদাহরণ'],
      rows: [
        ['অ্যাসিলোমেট', 'কোনো দেহগহ্বর নেই (মেসেনকাইম পূর্ণ)', 'Porifera, Cnidaria, Platyhelminthes (ফিতাকৃমি)'],
        ['সিউডোসিলোমেট', 'দেহগহ্বর আছে, কিন্তু পেরিটোনিয়াম আবৃত নয়', 'Nematoda (গোলকৃমি Ascaris), Rotifera'],
        ['ইউসিলোমেট', 'মেসোডার্ম থেকে সৃষ্ট পেরিটোনিয়াম আবৃত প্রকৃত সিলোম', 'Mollusca, Annelida, Arthropoda, Echinodermata, Chordata'],
        ['অপ্রতিসম প্রাণী', 'কোনো তলেই সমান দুই ভাগে ভাগ করা যায় না', 'আপেল শামুক (Pila globosa), স্পঞ্জ'],
        ['অরীয় বনাম দ্বি-অরীয়', 'অরীয়: কেন্দ্র দিয়ে >২ তল; দ্বি-অরীয়: মাত্র ২ তল', 'অরীয় = Hydra/জেলিফিশ; দ্বি-অরীয় = Ceoloplana'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 24-25', question: 'নিচের কোন পর্বটি সিউডোসিলোমেট প্রাণীর অন্তর্ভুক্ত?', answer: 'Nematoda (নেমাটোডা)' },
      { year: 'MAT 22-23', question: 'দ্বি-অরীয় প্রতিসাম্যতা কোন প্রাণীতে দেখা যায়?', answer: 'Ceoloplana (টিনোফোরা)' },
    ],
    update2026: [
      'ফাইনাল টাচ ২০২৬: Systema Naturae-এর ১০ম সংস্করণ (১৭৫৮ সাল) হলো প্রাণীর দ্বিপদ নামকরণের আনুষ্ঠানিক সূচনাকাল।',
      'ফাইনাল টাচ ২০২৬: Echinodermata-র লার্ভা দ্বিপার্শ্বীয় প্রতিসম, কিন্তু পরিণত প্রাণী পঞ্চঅরীয় প্রতিসম!',
    ],
    infoTwists: [
      { left: 'অপ্রতিসম = আপেল শামুক (Pila) ও স্পঞ্জ', right: 'দ্বি-অরীয় = Ceoloplana · গোলীয় = Volvox' },
      { left: 'সিউডোসিলোমেট = Nematoda (গোলকৃমি)', right: 'অ্যাসিলোমেট = Platyhelminthes (ফিতাকৃমি/চ্যাপ্টাকৃমি)' },
    ],
    medicalTraps: [
      'চ্যাপ্টাকৃমি (Platyhelminthes) ত্রিস্তরী হলেও এরা অ্যাসিলোমেট — সিউডোসিলোমেট নয়!',
      'শ্রেণিবিন্যাসের সর্বনিম্ন বা মৌলিক একক হলো প্রজাতি (Species), গণ (Genus) নয়।',
    ],
    diagramId: 'coelom_types',
    hasInteractiveDiagram: true,
  },
  {
    id: 'ch10_t2',
    chapterId: 'ch10',
    typeNumber: 2,
    title: 'নন-কর্ডাটার ৮টি প্রধান পর্ব (অনন্য বৈশিষ্ট্য, রেচন ও লার্ভা)',
    importance: 'highest',
    questionCount: 8,
    questionCountBn: '৮ বার',
    recentYears: ['MAT 25-26', 'MAT 24-25', 'MAT 23-24', 'MAT 21-22'],
    memoryStrategy: 'table',
    memoryHeadline: 'পানি নালি = Porifera বনাম পানি সংবহন = Echinodermata · রেচন: শিখা (Platy) → নেফ্রিডিয়া (Anne) → ম্যালপিজিয়ান (Arthro)!',
    memoryContent:
      'নন-কর্ডাটার ৮টি প্রধান পর্বের প্রত্যেকটির ১–২টি "সিগনেচার শব্দ" মনে রাখলেই ৯৫% MAT প্রশ্ন সরাসরি উত্তর করা যায়: Porifera (অস্টিয়া/কোয়ানোসাইট), Cnidaria (নিডোসাইট/সিলেন্টেরন), Platyhelminthes (শিখাকোষ), Nematoda (সিউডোসিলোম), Mollusca (ম্যান্টল/র‍্যাডুলা), Annelida (মেটামেরিজম/নেফ্রিডিয়া), Arthropoda (সন্ধিযুক্ত পা/কাইটিন), Echinodermata (পানি সংবহনতন্ত্র/টিউব ফিট)।',
    quickSummary: [
      'Porifera (ছিদ্রাল প্রাণী): অস্টিয়া, অসকুলাম, কোয়ানোসাইট (কলার কোষ), স্পিকিউল/স্পঞ্জিন, নালিতন্ত্র; লার্ভা = প্যারেনকাইমুলা/অ্যাম্ফিব্লাস্টুলা।',
      'Cnidaria (সমুদ্রের ফুল): নিডোসাইট, সিলেন্টেরন, পলিপ-মেডুসা বহুরূপতা; লার্ভা = প্ল্যানুলা।',
      'Platyhelminthes (চ্যাপ্টাকৃমি): শিখাকোষ (রেচন), অ্যাসিলোমেট; Nematoda (গোলকৃমি): সিউডোসিলোম, নলের ভেতর নল, যৌন দ্বিরূপতা।',
      'Mollusca (২য় বৃহত্তম): ম্যান্টল, র‍্যাডুলা (রেতিজিহ্বা), হিমোসায়ানিন (নীল রক্ত); লার্ভা = ট্রকোফোর/ভেলিজার। Annelida: মেটামেরিজম, সিটা/প্যারাপোডিয়া, নেফ্রিডিয়া, বদ্ধ সংবহন, ট্রকোফোর।',
      'Arthropoda (বৃহত্তম পর্ব, >৭৫%): সন্ধিযুক্ত উপাঙ্গ, কাইটিন বহিঃকঙ্কাল, পুঞ্জাক্ষি, হিমোসিল, ম্যালপিজিয়ান নালিকা।',
      'Echinodermata (সবই সামুদ্রিক): পঞ্চঅরীয়, পানি সংবহনতন্ত্র (টিউব ফিট/নালিকাপদ), মস্তক ও রেচনতন্ত্র নেই।',
    ],
    nctbBasics: [
      'বৃহত্তম পর্ব = Arthropoda (১ম), Mollusca (২য়), Chordata (৩য় বা ৪র্থ)।',
      'Echinodermata পর্বের কোনো মিঠাপানির বা স্থলজ সদস্য নেই — শতভাগ সামুদ্রিক।',
      'Annelida পর্বে প্রথম প্রকৃত খণ্ডকায়ন (মেটামেরিজম) ও বদ্ধ রক্ত সংবহনতন্ত্রের উদ্ভব ঘটে।',
      'Mollusca-র অধিকাংশের রক্তে তামাযুক্ত হিমোসায়ানিন রঞ্জক থাকে; তবে ব্যতিক্রম অক্টোপাস-স্কুইডে বদ্ধ সংবহন।',
    ],
    comparisonTable: {
      headers: ['পর্ব (Phylum)', 'অনন্য বৈশিষ্ট্য (Signature)', 'রেচন অঙ্গ / লার্ভা দশা'],
      rows: [
        ['Porifera', 'অস্টিয়া, অসকুলাম, কোয়ানোসাইট, পানি নালিতন্ত্র', 'ব্যাপন · প্যারেনকাইমুলা / অ্যাম্ফিব্লাস্টুলা'],
        ['Cnidaria', 'নিডোসাইট, সিলেন্টেরন, পলিপ ও মেডুসা', 'ব্যাপন · প্ল্যানুলা লার্ভা'],
        ['Platyhelminthes', 'চ্যাপ্টা দেহ, অ্যাসিলোমেট, চোষক ও হুক', 'শিখাকোষ (Flame cells) · রেডিয়া/সার্কারিয়া'],
        ['Nematoda', 'সিউডোসিলোম, নলের ভেতর নল, ইলাস্টিন কিউটিকল', 'রেনেট কোষ / নালি · র‍্যাবডিটিফর্ম'],
        ['Mollusca', 'ম্যান্টল, র‍্যাডুলা, পেশল পদ, হিমোসায়ানিন', 'নেফ্রিডিয়া/অর্গান অব বোজানাস · ট্রকোফোর/ভেলিজার'],
        ['Annelida', 'প্রকৃত খণ্ডকায়ন (মেটামেরিজম), সিটা, বদ্ধ সংবহন', 'নেফ্রিডিয়া · ট্রকোফোর লার্ভা'],
        ['Arthropoda', 'বৃহত্তম পর্ব, সন্ধিযুক্ত উপাঙ্গ, কাইটিন, হিমোসিল', 'ম্যালপিজিয়ান নালিকা / সবুজ গ্রন্থি'],
        ['Echinodermata', 'সবই সামুদ্রিক, পানি সংবহনতন্ত্র, নালিকাপদ', 'রেচনতন্ত্র ও মস্তক নেই · বাইপিনারিয়া লার্ভা'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 25-26', question: 'পানি সংবহনতন্ত্র ও নালিকাপদ (Tube feet) কোন পর্বের অনন্য বৈশিষ্ট্য?', answer: 'Echinodermata (একাইনোডার্মাটা)' },
      { year: 'MAT 23-24', question: 'শিখাকোষ (Flame cell) কোন পর্বের রেচন অঙ্গ?', answer: 'Platyhelminthes' },
    ],
    update2026: [
      'ফাইনাল টাচ ২০২৬: ট্রকোফোর লার্ভা Annelida এবং Mollusca উভয় পর্বেই দেখা যায় (বিবর্তনীয় সেতুবন্ধন)।',
    ],
    infoTwists: [
      { left: 'পানি নালিতন্ত্র (Canal system) = Porifera', right: 'পানি সংবহনতন্ত্র (Water vascular system) = Echinodermata' },
      { left: 'শিখাকোষ = Platyhelminthes', right: 'নেফ্রিডিয়া = Annelida · ম্যালপিজিয়ান নালিকা = Arthropoda' },
      { left: 'সবচেয়ে বড় পর্ব = Arthropoda (১ম)', right: '২য় বৃহত্তম পর্ব = Mollusca (ম্যান্টল ও র‍্যাডুলা)' },
    ],
    medicalTraps: [
      'তারা মাছ (Starfish), জেলিফিশ ও কাটলফিশ কেউই সত্যিকারের মাছ নয় — তারা মাছ = Echinodermata, জেলিফিশ = Cnidaria, কাটলফিশ = Mollusca!',
      'Echinodermata-তে কোনো মস্তক, মস্তিষ্ক বা রেচনতন্ত্র থাকে না।',
    ],
    diagramId: 'invertebrate_phyla',
    hasInteractiveDiagram: true,
  },
  {
    id: 'ch10_t3',
    chapterId: 'ch10',
    typeNumber: 3,
    title: 'কর্ডাটার ৩ মৌলিক বৈশিষ্ট্য ও ৩ উপপর্ব (Uro, Cephalo, Vertebrata)',
    importance: 'highest',
    questionCount: 6,
    questionCountBn: '৬ বার',
    recentYears: ['MAT 24-25', 'MAT 21-22'],
    memoryStrategy: 'logic',
    memoryHeadline: 'সব মেরুদণ্ডীই কর্ডেট, কিন্তু সব কর্ডেট মেরুদণ্ডী নয়! Uro (লেজে নটোকর্ড) → Cephalo (আজীবন) → Vertebrata (মেরুদণ্ড)!',
    memoryContent:
      'কর্ডাটা পর্বের ৩টি মৌলিক বৈশিষ্ট্য: (১) স্থিতিস্থাপক নটোকর্ড, (২) পৃষ্ঠীয় ফাঁপা স্নায়ুরজ্জু এবং (৩) গলবিলীয় ফুলকারন্ধ্র (সাথে পায়ু-পশ্চাৎ লেজ ও এন্ডোস্টাইল)। ৩টি উপপর্ব: Urochordata (টিউনিকাটা), Cephalochordata (অ্যাম্ফিঅক্সাস) এবং Vertebrata।',
    quickSummary: [
      'Urochordata (টিউনিকাটা/সাগর ফোয়ারা): কেবল লার্ভার লেজে নটোকর্ড থাকে; পরিণত প্রাণীর দেহ সেলুলোজ-সদৃশ টিউনিক আবরণে ঢাকা; উদাহরণ = Ascidia, Salpa।',
      'Cephalochordata: নটোকর্ড ও স্নায়ুরজ্জু আজীবন দেহের অগ্র থেকে পশ্চাৎ পর্যন্ত বিস্তৃত; উদাহরণ = Branchiostoma (অ্যাম্ফিঅক্সাস বা ল্যান্সলেট)।',
      'Vertebrata (Craniata): ভ্রূণীয় নটোকর্ড মেরুদণ্ড (কশেরুকা) দ্বারা প্রতিস্থাপিত হয় এবং মস্তিষ্ক করোটিকায় সুরক্ষিত থাকে।',
      'প্রোটোকর্ডাটা = Urochordata + Cephalochordata (আদিম কর্ডেট, মেরুদণ্ড নেই)।',
    ],
    nctbBasics: [
      'কর্ডাটার এন্ডোস্টাইল গ্রন্থি মেরুদণ্ডী প্রাণীতে থাইরয়েড গ্রন্থিতে রূপান্তরিত হয়।',
      'নন-কর্ডাটার স্নায়ুরজ্জু অঙ্কীয় ও নিরেট, কিন্তু কর্ডাটার স্নায়ুরজ্জু পৃষ্ঠীয় ও ফাঁপা।',
      'কর্ডাটার হৃৎপিণ্ড অঙ্কীয় দিকে (বক্ষের সামনে) এবং রক্ত সংবহনতন্ত্র বদ্ধ।',
    ],
    comparisonTable: {
      headers: ['উপপর্ব', 'নটোকর্ডের অবস্থা', 'বিশেষ বৈশিষ্ট্য ও উদাহরণ'],
      rows: [
        ['Urochordata', 'শুধুমাত্র লার্ভার লেজে সীমাবদ্ধ', 'টিউনিক আবরণ, প্রতিগামী রূপান্তর · Ascidia, Herdmania'],
        ['Cephalochordata', 'আজীবন মাথা থেকে লেজ পর্যন্ত বিস্তৃত', 'ভাল্লুকাকৃতি/ভল্লাকার, মায়োটোম পেশি · Branchiostoma (অ্যাম্ফিঅক্সাস)'],
        ['Vertebrata', 'ভ্রূণে থাকে, পরে মেরুদণ্ডে রূপান্তরিত', 'করোটিকা (ক্রেইনিয়াম), ২–৪ প্রকোষ্ঠ হৃৎপিণ্ড · মাছ থেকে মানুষ'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 24-25', question: 'কোন উপপর্বে শুধুমাত্র লার্ভা দশায় লেজে নটোকর্ড উপস্থিত থাকে?', answer: 'Urochordata (ইউরোকর্ডাটা)' },
      { year: 'MAT 21-22', question: 'Branchiostoma (অ্যাম্ফিঅক্সাস) কোন উপপর্বের প্রাণী?', answer: 'Cephalochordata' },
    ],
    update2026: [
      'ফাইনাল টাচ ২০২৬: এন্ডোস্টাইল হলো কর্ডেটদের গলবিলীয় গ্রন্থি যা উচ্চতর মেরুদণ্ডী প্রাণীতে থাইরয়েড গ্রন্থিতে বিবর্তিত হয়েছে।',
    ],
    infoTwists: [
      { left: 'কর্ডাটা স্নায়ুরজ্জু = পৃষ্ঠীয় (পিঠে) ও ফাঁপা', right: 'নন-কর্ডাটা স্নায়ুরজ্জু = অঙ্কীয় (পেটে) ও নিরেট' },
      { left: 'Urochordata = কেবল লার্ভার লেজে নটোকর্ড (Ascidia)', right: 'Cephalochordata = আজীবন সারা দেহে নটোকর্ড (Branchiostoma)' },
    ],
    medicalTraps: [
      'হিমিকর্ডাটা (Balanoglossus) এখন আর কর্ডাটার উপপর্ব নয় — এটি একটি আলাদা নন-কর্ডাটা পর্ব!',
    ],
    diagramId: 'chordata_subphyla',
    hasInteractiveDiagram: true,
  },
  {
    id: 'ch10_t4',
    chapterId: 'ch10',
    typeNumber: 4,
    title: 'ভার্টেব্রাটার শ্রেণিসমূহ (হাঙর, অস্থিমাছ, উভচর, সরীসৃপ, পাখি, স্তন্যপায়ী)',
    importance: 'highest',
    questionCount: 6,
    questionCountBn: '৬ বার',
    recentYears: ['MAT 25-26', 'MAT 24-25', 'MAT 23-24'],
    memoryStrategy: 'table',
    memoryHeadline: 'হৃৎপিণ্ড প্রকোষ্ঠ: মাছ ২ → উভচর ৩ → সরীসৃপ ৩.৫ (কুমির ৪!) → পাখি ও স্তন্যপায়ী ৪ (উষ্ণরক্ত)!',
    memoryContent:
      'ভার্টিব্রাটার প্রধান শ্রেণিগুলোর তুলনা: Chondrichthyes (হাঙর: প্ল্যাকয়েড, হেটারোসার্কাল, অপারকুলাম নেই), Actinopterygii (রুই/ইলিশ: সাইক্লয়েড/টিনয়েড, হোমোসার্কাল, পটকা), Amphibia (নগ্ন ত্বক, ৩ প্রকোষ্ঠ), Reptilia (এপিডার্মাল আঁইশ, কুমিরে পূর্ণ ৪), Aves (পালক, বায়ুপূর্ণ ফাঁপা অস্থি), Mammalia (লোম, স্তনগ্রন্থি, ডায়াফ্রাম, নিউক্লিয়াসবিহীন RBC)।',
    quickSummary: [
      'Agnatha (চোয়ালবিহীন): Myxini (হ্যাগফিশ — কোনো লার্ভা নেই, ৫–১৫ জোড়া ফুলকারন্ধ্র) ও Petromyzontida (ল্যাম্প্রে — অ্যামোসিট লার্ভা, ৭ জোড়া ফুলকারন্ধ্র)।',
      'Chondrichthyes (তরুণাস্থিমাছ): প্ল্যাকয়েড আঁইশ, ৫–৭ জোড়া উন্মুক্ত ফুলকারন্ধ্র (অপারকুলাম ও পটকা নেই), হেটারোসার্কাল লেজ; উদাহরণ = Scoliodon (হাঙর)।',
      'Actinopterygii (রশ্মিময় পাখনা অস্থিমাছ): সাইক্লয়েড/টিনয়েড আঁইশ, অপারকুলাম ও পটকা আছে, হোমোসার্কাল লেজ; Sarcopterygii = ফুসফুসমাছ (Neoceratodus, Latimeria)।',
      'Amphibia: ৩ প্রকোষ্ঠ, নগ্ন আর্দ্র ত্বক, অগ্রপদে ৪ ও পশ্চাৎপদে ৫ নখরবিহীন আঙুল। Reptilia: শুষ্ক এপিডার্মাল আঁইশ, নখরযুক্ত ৫ আঙুল, অসম্পূর্ণ ৪ প্রকোষ্ঠ (কুমির = পূর্ণ ৪)।',
      'Aves (পাখি): পালক, চোয়াল চঞ্চুতে রূপান্তরিত (দাঁত নেই), নিউম্যাটিক (বায়ুপূর্ণ ফাঁপা) অস্থি, ৪ প্রকোষ্ঠ, উষ্ণরক্ত (হোমিওথার্মিক)।',
      'Mammalia: লোম, ঘর্ম/তৈল/স্তনগ্রন্থি, পেশল ডায়াফ্রাম, ৭টি গ্রীবাদেশীয় কশেরুকা, নিউক্লিয়াসবিহীন RBC (ব্যতিক্রম: উট ও লামা)।',
    ],
    nctbBasics: [
      'শীতলরক্ত (পয়কিলোথার্মিক/এক্টোথার্মিক): মাছ, উভচর ও সরীসৃপ। উষ্ণরক্ত (হোমিওথার্মিক/এন্ডোথার্মিক): পাখি (Aves) ও স্তন্যপায়ী (Mammalia)।',
      'সিল্যাকান্থ (Latimeria) হলো জীবন্ত জীবাশ্ম (Sarcopterygii শ্রেণির মাছ)।',
      'স্তন্যপায়ী হয়েও ডিম পাড়ে = প্লাটিপাস (Ornithorhynchus) ও একিডনা (প্রোটোথেরিয়া)।',
    ],
    comparisonTable: {
      headers: ['শ্রেণি (Class)', 'হৃৎপিণ্ড ও রক্ত', 'ত্বক/আঁইশ ও বিশেষ শনাক্তকারী বৈশিষ্ট্য'],
      rows: [
        ['Chondrichthyes (হাঙর)', '২ প্রকোষ্ঠ · শীতল', 'প্ল্যাকয়েড আঁইশ, ৫–৭ জোড়া উন্মুক্ত ফুলকা, হেটারোসার্কাল লেজ'],
        ['Actinopterygii (রুই/ইলিশ)', '২ প্রকোষ্ঠ · শীতল', 'সাইক্লয়েড/টিনয়েড, অপারকুলাম, বায়ুথলি/পটকা, হোমোসার্কাল লেজ'],
        ['Amphibia (ব্যাঙ)', '৩ প্রকোষ্ঠ · শীতল', 'নগ্ন গ্রন্থিময় ত্বক, অগ্রপদে ৪ ও পশ্চাৎপদে ৫ নখরহীন আঙুল'],
        ['Reptilia (সাপ/কুমির)', 'অসম্পূর্ণ ৪ (কুমির ৪) · শীতল', 'শুষ্ক এপিডার্মাল আঁইশ, নখরযুক্ত আঙুল, ক্লোয়াকা'],
        ['Aves (পাখি)', '৪ প্রকোষ্ঠ · উষ্ণরক্ত', 'পালক, বায়ুপূর্ণ ফাঁপা অস্থি, চঞ্চু (দাঁতহীন), সিরিংক্স'],
        ['Mammalia (মানুষ/বাঘ)', '৪ প্রকোষ্ঠ · উষ্ণরক্ত', 'লোম, স্তনগ্রন্থি, ডায়াফ্রাম, নিউক্লিয়াসবিহীন RBC (ব্যতিক্রম উট/লামা)'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 25-26', question: 'কোন সরীসৃপ প্রাণীর হৃৎপিণ্ড সম্পূর্ণ চার প্রকোষ্ঠবিশিষ্ট?', answer: 'কুমির (Crocodylus)' },
      { year: 'MAT 23-24', question: 'প্ল্যাকয়েড আঁইশ ও হেটারোসার্কাল লেজ কোন শ্রেণির বৈশিষ্ট্য?', answer: 'Chondrichthyes (হাঙর)' },
    ],
    update2026: [
      'ফাইনাল টাচ ২০২৬: হ্যাগফিশ (Myxini)-কে "স্লাইম ইল" বলা হয় এবং এর কোনো লার্ভা দশা নেই; কিন্তু ল্যাম্প্রে (Petromyzontida)-তে অ্যামোসিট লার্ভা থাকে।',
    ],
    infoTwists: [
      { left: 'Chondrichthyes = প্ল্যাকয়েড আঁইশ, অপারকুলাম নেই, পটকা নেই', right: 'Actinopterygii = সাইক্লয়েড/টিনয়েড, অপারকুলাম ও পটকা আছে' },
      { left: 'উভচর = অগ্রপদে ৪, পশ্চাৎপদে ৫ (নখরহীন)', right: 'সরীসৃপ = প্রতি পায়ে ৫ আঙুল (নখরযুক্ত)' },
      { left: 'স্তন্যপায়ীর RBC = নিউক্লিয়াসবিহীন', right: 'ব্যতিক্রম স্তন্যপায়ী = উট ও লামা (নিউক্লিয়াসযুক্ত RBC)' },
    ],
    medicalTraps: [
      'বাদুড় (Mammalia) উড়তে পারলেও পাখি নয় এবং তিমি-ডলফিন (Mammalia) পানিতে থাকলেও মাছ নয়!',
      'পাখির শব্দযন্ত্রের নাম সিরিংক্স (Syrinx), মানুষের ল্যারিংক্স নয়।',
    ],
    diagramId: 'chordata_classes',
    hasInteractiveDiagram: true,
  },
  {
    id: 'ch10_t5',
    chapterId: 'ch10',
    typeNumber: 5,
    title: 'মাইনর ফাইলা, জীববৈচিত্র্য ও প্রবাল প্রাচীর',
    importance: 'medium',
    questionCount: 2,
    questionCountBn: '২ বার',
    recentYears: ['MAT 22-23', 'MAT 19-20'],
    memoryStrategy: 'fact',
    memoryHeadline: 'প্রবাল প্রাচীর = "সমুদ্রের রেইন ফরেস্ট" (Cnidaria) · জীববৈচিত্র্য ৩ প্রকার: জিনগত, প্রজাতিগত, বাস্তুতান্ত্রিক!',
    memoryContent:
      'প্রাণিজগতের ৩৩টি পর্বের মধ্যে ৯টি মেজর ফাইলা এবং বাকি ২৪টি মাইনর ফাইলা (যেমন Ctenophora, Rotifera, Hemichordata)। জীববৈচিত্র্য ৩ স্তরে বিভক্ত: জিনগত (অন্তঃপ্রজাতিক), প্রজাতিগত এবং বাস্তুতান্ত্রিক বৈচিত্র্য।',
    quickSummary: [
      'প্রবাল প্রাচীর (Coral Reef) তৈরি করে Cnidaria পর্বের অ্যান্থোজোয়া শ্রেণির প্রাণীরা; একে "সমুদ্রের রেইন ফরেস্ট" (Rainforest of the Sea) বলা হয়।',
      'অ্যাম্বুল্যাক্রাল খাঁজ (Ambulacral groove) Echinodermata পর্বের মৌখিক তলে (নালিকাপদের সারি) দেখা যায়।',
      'মাইনর ফাইলা উদাহরণ: Rotifera (সিউডোসিলোমেট, হুইল অরগান), Ctenophora (দ্বি-অরীয়, চিরুনি প্লেট), Hemichordata (Balanoglossus)।',
      'জিনগত বৈচিত্র্য = একই প্রজাতির ভেতরে জিনের পার্থক্য (যেমন মানুষের গায়ের রং বা ধানের জাত)।',
    ],
    nctbBasics: [
      'বাংলাদেশের একমাত্র প্রবাল দ্বীপ সেন্টমার্টিন দ্বীপে (নারিকেল জিঞ্জিরা) প্রবাল প্রাচীর দেখা যায়।',
      'ট্যাক্সোনমির জনক = ক্যারোলাস লিনিয়াস; শ্রেণিবিন্যাসের আধুনিক পদ্ধতিতে DNA বারকোডিং ও আণবিক বৈশিষ্ট্য ব্যবহৃত হয়।',
    ],
    comparisonTable: {
      headers: ['বিষয়', 'মূল তথ্য', 'মেডিকেল পয়েন্ট'],
      rows: [
        ['জিনগত বৈচিত্র্য', 'একই প্রজাতির সদস্যদের মধ্যে জিনের ভিন্নতা', 'রোগ প্রতিরোধ ও অভিযোজনের ভিত্তি'],
        ['প্রজাতিগত বৈচিত্র্য', 'নির্দিষ্ট অঞ্চলে প্রজাতির মোট সংখ্যা ও প্রাচুর্য', 'নিরক্ষীয় রেইন ফরেস্টে সর্বাধিক'],
        ['প্রবাল প্রাচীর', 'সমুদ্রের রেইন ফরেস্ট', 'Cnidaria পর্বের প্রাণীর CaCO₃ কঙ্কাল'],
        ['মাইনর ফাইলা', 'প্রজাতি সংখ্যা কম (~২৪টি পর্ব)', 'Rotifera, Ctenophora, Hemichordata'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 22-23', question: 'কোন বাস্তুতন্ত্রকে "সমুদ্রের রেইন ফরেস্ট" বলা হয়?', answer: 'প্রবাল প্রাচীর (Coral reef)' },
    ],
    medicalTraps: [
      'প্রবাল (Coral) কোনো উদ্ভিদ বা পাথর নয় — এটি Cnidaria পর্বের সামুদ্রিক প্রাণী!',
    ],
    diagramId: 'minor_phyla_biodiversity',
    hasInteractiveDiagram: true,
  },
  {
    id: 'ch10_t6',
    chapterId: 'ch10',
    typeNumber: 6,
    title: 'মেডিকেল কমন প্রাণীদের বৈজ্ঞানিক নাম (মাস্ট-মেমোরাইজ তালিকা)',
    importance: 'medium',
    questionCount: 2,
    questionCountBn: '২ বার',
    recentYears: ['MAT 24-25', 'MAT 20-21'],
    memoryStrategy: 'fact',
    memoryHeadline: 'জাতীয় প্রতীক + কমন পর্বের ১১টি বৈজ্ঞানিক নাম: Tenualosa ilisha, Copsychus saularis, Panthera tigris!',
    memoryContent:
      'মেডিকেল ভর্তি পরীক্ষায় বাংলাদেশের জাতীয় প্রাণীদের এবং প্রতিটি পর্বের প্রতিনিধি প্রাণীদের বৈজ্ঞানিক নাম সরাসরি আসে। গণ (Genus) বড় হাতের এবং প্রজাতি (Species) ছোট হাতের অক্ষরে শুরু হয়।',
    quickSummary: [
      'জাতীয় প্রাণী/মাছ/পাখি: রয়েল বেঙ্গল টাইগার (Panthera tigris), ইলিশ (Tenualosa ilisha), দোয়েল (Copsychus saularis)।',
      'কৃমি ও শামুক: ফিতাকৃমি (Taenia solium), গোলকৃমি (Ascaris lumbricoides), কেঁচো (Metaphire posthuma), আপেল শামুক (Pila globosa)।',
      'পতঙ্গ ও তারা মাছ: তেলাপোকা (Periplaneta americana), ঘাসফড়িং (Poekilocerus pictus), তারা মাছ (Astropecten euryacanthus)।',
      'উভচর ও সরীসৃপ: কুনোব্যাঙ (Duttaphrynus melanostictus), গোখরা সাপ (Naja naja), রুই মাছ (Labeo rohita)।',
    ],
    nctbBasics: [
      'বৈজ্ঞানিক নামের নিয়ম: প্রথম পদ গণ (Capital letter), দ্বিতীয় পদ প্রজাতি (small letter), হাতে লিখলে আলাদাভাবে নিচে দাগ দিতে হয়।',
      'প্রাণী নামকরণে টটোনিম (Tautonym — গণ ও প্রজাতি একই নাম, যেমন Naja naja, Catla catla) বৈধ, কিন্তু উদ্ভিদে বৈধ নয়।',
    ],
    comparisonTable: {
      headers: ['প্রাণীর নাম', 'বৈজ্ঞানিক নাম', 'পর্ব / শ্রেণি'],
      rows: [
        ['ফিতাকৃমি / গোলকৃমি', 'Taenia solium / Ascaris lumbricoides', 'Platyhelminthes / Nematoda'],
        ['কেঁচো / আপেল শামুক', 'Metaphire posthuma / Pila globosa', 'Annelida / Mollusca'],
        ['তেলাপোকা / তারা মাছ', 'Periplaneta americana / Astropecten', 'Arthropoda / Echinodermata'],
        ['ইলিশ / কুনোব্যাঙ', 'Tenualosa ilisha / Duttaphrynus melanostictus', 'Actinopterygii / Amphibia'],
        ['গোখরা / দোয়েল / বাঘ', 'Naja naja / Copsychus saularis / Panthera tigris', 'Reptilia / Aves / Mammalia'],
      ],
    },
    realMatExamples: [
      { year: 'MAT 24-25', question: 'বাংলাদেশের জাতীয় পাখি দোয়েলের বৈজ্ঞানিক নাম কোনটি?', answer: 'Copsychus saularis' },
      { year: 'MAT 20-21', question: 'কুনোব্যাঙের আধুনিক বৈজ্ঞানিক নাম কোনটি?', answer: 'Duttaphrynus melanostictus' },
    ],
    infoTwists: [
      { left: 'প্রাণীতে টটোনিম (Naja naja, Catla catla) = বৈধ (ICZN)', right: 'উদ্ভিদে টটোনিম = অবৈধ (ICN)' },
    ],
    medicalTraps: [
      'কেঁচোর আধুনিক বৈজ্ঞানিক নাম Metaphire posthuma (পুরনো নাম Pheretima posthuma) এবং কুনোব্যাঙের আধুনিক নাম Duttaphrynus melanostictus (পুরনো Bufo melanostictus)!',
    ],
    diagramId: 'scientific_names_match',
    hasInteractiveDiagram: true,
  },
];
