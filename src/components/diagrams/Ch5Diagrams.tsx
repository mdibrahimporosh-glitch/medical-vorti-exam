import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const VillusLayersSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="ক্ষুদ্রান্ত্রের ভিলাস ও ৪টি স্তরের চিত্র">
    {/* Finger-like Villus projection */}
    <path
      d="M122 178 V84 C122 36, 202 36, 202 84 V178 Z"
      fill="#10b981"
      fillOpacity="0.16"
      stroke="#10b981"
      strokeWidth="2.8"
    />
    {/* Brush border microvilli wavy top */}
    <path d="M124 68 Q134 44 148 44 T174 44 T200 68" fill="none" stroke="#34d399" strokeWidth="3.5" strokeDasharray="3 3" />

    {/* Central Lacteal (lymphatic vessel) */}
    <path d="M156 178 V88 C156 76, 168 76, 168 88 V178" fill="#facc15" fillOpacity="0.5" stroke="#eab308" strokeWidth="2.2" />
    {/* Capillaries around lacteal */}
    <path d="M142 176 V92 C142 66, 182 66, 182 92 V176" fill="none" stroke="#ef4444" strokeWidth="2" opacity="0.75" />

    {/* Goblet cell in mucosa */}
    <ellipse cx="122" cy="116" rx="7" ry="11" fill="#06b6d4" stroke="#67e8f9" strokeWidth="1.6" />

    {/* 4 Layers Base Strip */}
    <rect x="44" y="178" width="236" height="10" fill="#10b981" fillOpacity="0.35" />
    <rect x="44" y="188" width="236" height="10" fill="#06b6d4" fillOpacity="0.35" />
    <rect x="44" y="198" width="236" height="10" fill="#f59e0b" fillOpacity="0.35" />
    <rect x="44" y="208" width="236" height="10" fill="#8b5cf6" fillOpacity="0.35" />

    <SvgCallout x={294} y={40} tx={184} ty={50} letter="A" label="ব্রাশ বর্ডার" sublabel="মাইক্রোভিলাই (শোষণ +)" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={64} y={114} tx={116} ty={116} letter="B" label="গবলেট কোষ" sublabel="মিউকোসা · সর্বোচ্চ বৃহদন্ত্রে" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={296} y={116} tx={166} ty={114} letter="C" label="ল্যাকটিয়েল নালি" sublabel="কেন্দ্রীয় লসিকা (ফ্যাট)" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={198} tx={276} ty={206} letter="D" label="৪ স্তর (সে-পে-সা-মি)" sublabel="সেরোসা → মিউকোসা" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const DigestiveEnzymesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="পরিপাক এনজাইম ও উৎস গ্রন্থির চিত্র">
    <rect x="14" y="18" width="108" height="180" rx="10" fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeWidth="1.8" />
    <rect x="136" y="18" width="108" height="180" rx="10" fill="#f59e0b" fillOpacity="0.1" stroke="#f59e0b" strokeWidth="1.8" />
    <rect x="258" y="18" width="108" height="180" rx="10" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="1.8" />

    <text x="68" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-cyan-700">লালাগ্রন্থি</text>
    <text x="190" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-amber-700">পাকস্থলী</text>
    <text x="312" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-emerald-700">অগ্ন্যাশয়</text>

    <SvgCallout x={68} y={96} letter="A" label="টায়ালিন · মল্টেজ" sublabel="শর্করা পরিপাক" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={68} y={160} letter="B" label="লাইসোজাইম" sublabel="ব্যাকটেরিয়া নাশক!" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={118} letter="C" label="পেপসিন (আমিষ)" sublabel="অগ্ন্যাশয় থেকে নয়!" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={312} y={118} letter="D" label="ট্রিপসিন · কাইমো" sublabel="আমিষ / ডাল (25-26)" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const LiverGallbladderPancreasSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="যকৃত, পিত্তথলি, অগ্ন্যাশয় ও ডিওডেনাম চিত্র">
    {/* Liver Right Lobe (Large) + Left Lobe */}
    <path d="M58 98 C54 44, 142 32, 184 56 L176 114 C132 118, 66 122, 58 98 Z" fill="#b45309" fillOpacity="0.82" stroke="#f59e0b" strokeWidth="2" />
    <path d="M184 56 C214 54, 240 70, 232 88 C216 98, 194 102, 176 114 Z" fill="#92400e" fillOpacity="0.78" stroke="#f59e0b" strokeWidth="1.8" />

    {/* Gallbladder tucked under right lobe */}
    <ellipse cx="144" cy="126" rx="18" ry="11" fill="#10b981" stroke="#6ee7b7" strokeWidth="2" />
    {/* Bile duct */}
    <path d="M162 126 L194 142 L194 166" fill="none" stroke="#10b981" strokeWidth="3.5" />

    {/* C-shaped Duodenum */}
    <path d="M188 122 C164 148, 166 196, 206 200" fill="none" stroke="#f43f5e" strokeWidth="14" strokeLinecap="round" opacity="0.45" />

    {/* Leaf-shaped Pancreas */}
    <path d="M196 158 C234 142, 286 146, 304 160 C286 176, 230 180, 196 168 Z" fill="#eab308" fillOpacity="0.55" stroke="#facc15" strokeWidth="2" />

    <SvgCallout x={98} y={32} tx={112} ty={68} letter="A" label="যকৃতের ডান খণ্ড" sublabel="বৃহত্তম · পিত্ত তৈরি" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={166} tx={138} ty={134} letter="B" label="পিত্তথলি (জমা)" sublabel="বাইল সল্ট → ইমালসিফিকেশন" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={110} tx={262} ty={154} letter="C" label="অগ্ন্যাশয় (মিশ্র)" sublabel="আইলেটস ও এনজাইম" color="#eab308" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={286} y={206} tx={196} ty={196} letter="D" label="ডিওডেনাম" sublabel="পিত্ত ও অগ্ন্যাশয় রস গ্রহণ" color="#f43f5e" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const IsletsHormonesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="আইলেটস অব ল্যাঙ্গারহ্যান্স ও হরমোন চিত্র">
    {/* Islet cluster */}
    <circle cx="190" cy="86" r="56" fill="#8b5cf6" fillOpacity="0.14" stroke="#8b5cf6" strokeWidth="2.2" />
    {/* Alpha cells */}
    <circle cx="164" cy="70" r="14" fill="#ef4444" fillOpacity="0.75" />
    <text x="164" y="75" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff">α</text>
    {/* Beta cells */}
    <circle cx="206" cy="78" r="18" fill="#10b981" fillOpacity="0.8" />
    <text x="206" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0b1120">β</text>
    {/* Delta cell */}
    <circle cx="182" cy="112" r="12" fill="#06b6d4" fillOpacity="0.8" />
    <text x="182" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b1120">δ</text>

    <SvgCallout x={78} y={54} tx={150} ty={68} letter="A" label="আলফা (α) → গ্লুকাগন" sublabel="গ্লুকোজ বাড়ায়" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={58} tx={224} ty={76} letter="B" label="বিটা (β) → ইনসুলিন" sublabel="প্রোটিন হরমোন · কমায়" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={98} y={176} tx={174} ty={122} letter="C" label="ডেল্টা (δ) → সোমাটোস্ট্যাটিন" sublabel="α ও β ক্ষরণ নিয়ন্ত্রণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={176} letter="D" label="গ্যাস্ট্রিন হরমোন" sublabel="পাকস্থলীর HCl নিয়ন্ত্রক" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const StomachParietalSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="পাকস্থলীর গঠন ও প্যারাইটাল কোষ চিত্র">
    {/* Esophagus entering Cardia */}
    <rect x="132" y="16" width="22" height="44" rx="4" fill="#94a3b8" fillOpacity="0.35" stroke="#94a3b8" strokeWidth="2" />
    {/* J-shaped Stomach */}
    <path
      d="M154 56 C178 30, 232 42, 232 96 C232 152, 198 192, 146 190 C112 188, 96 164, 114 146 C126 134, 144 136, 150 116 C154 96, 134 78, 132 58 Z"
      fill="#f43f5e"
      fillOpacity="0.22"
      stroke="#f43f5e"
      strokeWidth="2.8"
    />
    {/* Parietal cell zoom marker */}
    <circle cx="192" cy="126" r="14" fill="#f59e0b" fillOpacity="0.35" stroke="#f59e0b" strokeWidth="2" />
    <text x="192" y="130" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-amber-700">HCl</text>

    <SvgCallout x={70} y={48} tx={138} ty={58} letter="A" label="কার্ডিয়াক অংশ" sublabel="অন্ননালী উন্মুক্ত হয়" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={58} tx={220} ty={68} letter="B" label="ফান্ডাস ও বডি" sublabel="গ্যাস্ট্রিক রস ২ লি./দিন" color="#f43f5e" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={136} tx={206} ty={126} letter="C" label="প্যারাইটাল কোষ" sublabel="HCl ও ইন্ট্রিনসিক ফ্যাক্টর" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={76} y={196} tx={116} ty={168} letter="D" label="পাইলোরাস" sublabel="ডিওডেনামে খোলে" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ToothTongueSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="দাঁতের লম্বচ্ছেদ ও জিহ্বার স্বাদ ম্যাপ চিত্র">
    {/* Left: Tooth longitudinal section */}
    <path d="M58 92 C54 44, 134 44, 130 92 L122 174 L104 174 L94 128 L84 174 L66 174 Z" fill="#f8fafc" fillOpacity="0.22" stroke="#475569" strokeWidth="4.5" />
    {/* Dentin */}
    <path d="M66 94 C64 56, 124 56, 122 94 L116 164 L104 164 L94 120 L84 164 L72 164 Z" fill="#fde68a" fillOpacity="0.4" />
    {/* Pulp with nerves & vessels */}
    <path d="M80 96 C80 74, 108 74, 108 96 L102 146 L94 112 L86 146 Z" fill="#ef4444" fillOpacity="0.72" />

    {/* Right: Tongue taste map */}
    <path d="M236 52 C236 160, 278 188, 294 188 C310 188, 352 160, 352 52 Z" fill="#f43f5e" fillOpacity="0.22" stroke="#f43f5e" strokeWidth="2.4" />
    {/* Bitter back zone */}
    <ellipse cx="294" cy="74" rx="34" ry="14" fill="#8b5cf6" fillOpacity="0.55" />
    {/* Sweet tip zone */}
    <ellipse cx="294" cy="170" rx="22" ry="12" fill="#10b981" fillOpacity="0.65" />

    <SvgCallout x={96} y={24} tx={94} ty={52} letter="A" label="এনামেল (সবচেয়ে শক্ত)" sublabel="রক্তনালি নেই" color="#38bdf8" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={96} y={204} tx={94} ty={104} letter="B" label="পাল্প (রক্তনালি ও স্নায়ু)" sublabel="দুধদাঁত: I2 C1 P0 M2" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={206} tx={294} ty={176} letter="C" label="অগ্রভাগ: মিষ্টি স্বাদ" sublabel="পার্শ্বে নোনতা ও টক" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={24} tx={294} ty={70} letter="D" label="পশ্চাৎভাগ: তিক্ত স্বাদ" sublabel="ভ্যালেট প্যাপিলা" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BmiNutritionSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 205" className="w-full h-auto" role="img" aria-label="BMI স্কেল ও পুষ্টিজনিত রোগ চিত্র">
    {/* BMI 4-zone bar */}
    <rect x="20" y="42" width="76" height="28" rx="6" fill="#38bdf8" fillOpacity="0.45" />
    <rect x="100" y="42" width="84" height="28" rx="6" fill="#10b981" fillOpacity="0.55" />
    <rect x="188" y="42" width="84" height="28" rx="6" fill="#f59e0b" fillOpacity="0.65" />
    <rect x="276" y="42" width="84" height="28" rx="6" fill="#ef4444" fillOpacity="0.65" />

    <text x="58" y="60" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono fill-slate-900">&lt;18.5</text>
    <text x="142" y="60" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono fill-slate-900">18.5-24.9</text>
    <text x="230" y="60" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono fill-slate-900">25.0-29.9</text>
    <text x="318" y="60" textAnchor="middle" fontSize="10" fontWeight="700" className="font-mono fill-slate-900">30.0+</text>

    <SvgCallout x={100} y={120} tx={142} ty={70} letter="A" label="স্বাভাবিক BMI" sublabel="১৮.৫ – ২৪.৯ kg/m²" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={120} tx={230} ty={70} letter="B" label="অতিরিক্ত ওজন (Overweight)" sublabel="২৫.০ – ২৯.৯ (MAT 16-17)" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={176} tx={318} ty={70} letter="C" label="স্থূলতা → হার্ট ডিজিজ · ফলিক অ্যাসিড → মেগালোব্লাস্টিক" sublabel="BMI = ওজন (kg) ÷ উচ্চতা² (m²)" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
