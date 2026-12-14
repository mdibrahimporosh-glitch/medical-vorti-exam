import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const FiveWbcSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="৫ প্রকার শ্বেত রক্তকণিকার (WBC) তুলনামূলক চিত্র">
    {/* 5 WBC circles across top half */}
    {/* 1. Neutrophil (multi-lobed) */}
    <circle cx="44" cy="64" r="24" fill="#06b6d4" fillOpacity="0.18" stroke="#06b6d4" strokeWidth="2" />
    <circle cx="36" cy="58" r="6" fill="#0284c7" />
    <circle cx="52" cy="58" r="6" fill="#0284c7" />
    <circle cx="44" cy="72" r="6" fill="#0284c7" />
    <line x1="40" y1="60" x2="48" y2="60" stroke="#0284c7" strokeWidth="2.5" />

    {/* 2. Eosinophil (2-lobed) */}
    <circle cx="116" cy="64" r="24" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="2" />
    <circle cx="107" cy="64" r="8" fill="#d97706" />
    <circle cx="125" cy="64" r="8" fill="#d97706" />
    <line x1="112" y1="64" x2="120" y2="64" stroke="#d97706" strokeWidth="2.5" />

    {/* 3. Basophil (S-shaped + heparin granules) */}
    <circle cx="190" cy="64" r="24" fill="#ef4444" fillOpacity="0.18" stroke="#ef4444" strokeWidth="2.2" />
    <path d="M180 56 C192 48, 200 62, 188 68 C178 74, 194 80, 200 72" fill="none" stroke="#dc2626" strokeWidth="6" strokeLinecap="round" />

    {/* 4. Monocyte (large kidney-shaped) */}
    <circle cx="264" cy="64" r="26" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2" />
    <path d="M254 50 C276 46, 282 78, 256 78 C248 74, 258 64, 254 50 Z" fill="#059669" />

    {/* 5. Lymphocyte (large round nucleus) */}
    <circle cx="336" cy="64" r="22" fill="#8b5cf6" fillOpacity="0.18" stroke="#8b5cf6" strokeWidth="2" />
    <circle cx="336" cy="64" r="15" fill="#7c3aed" />

    <text x="116" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-stone-600">দানাদার (৩টি)</text>
    <text x="300" y="106" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-stone-600">অদানাদার (২টি)</text>

    <SvgCallout x={82} y={142} tx={44} ty={88} letter="A" label="নিউট্রোফিল (২–৫ খণ্ড)" sublabel="ফ্যাগোসাইটোসিস" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={156} y={196} tx={190} ty={88} letter="B" label="বেসোফিল (হেপারিন)" sublabel="রক্ত জমাট রোধ করে" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={286} y={142} tx={264} ty={90} letter="C" label="মনোসাইট → ম্যাক্রোফেজ" sublabel="বৃক্কাকার নিউক্লিয়াস" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={196} tx={336} ty={86} letter="D" label="লিম্ফোসাইট (অ্যান্টিবডি)" sublabel="শিশুদের রক্তে বেশি" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HeartValvesNodesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="হৃৎপিণ্ডের ৪ কপাটিকা ও SA-AV নোড চিত্র">
    {/* Stylized 4-chamber heart */}
    <path
      d="M190 46 C158 22, 108 38, 108 86 C108 140, 152 184, 190 208 C228 184, 272 140, 272 86 C272 38, 222 22, 190 46 Z"
      fill="#ef4444"
      fillOpacity="0.16"
      stroke="#ef4444"
      strokeWidth="2.8"
    />
    {/* Thick left ventricle wall (viewer's right side) */}
    <path d="M266 106 C262 152, 224 186, 190 206" fill="none" stroke="#dc2626" strokeWidth="8.5" strokeLinecap="round" />
    {/* Septum & AV divider */}
    <line x1="190" y1="54" x2="190" y2="202" stroke="#991b1b" strokeWidth="3.5" />
    <line x1="112" y1="108" x2="268" y2="108" stroke="#991b1b" strokeWidth="2.2" strokeDasharray="6 4" />

    {/* SA Node (Right Atrium top) */}
    <circle cx="136" cy="70" r="8.5" fill="#facc15" stroke="#fef08a" strokeWidth="2" />
    {/* AV Node & Bundle of His */}
    <circle cx="182" cy="102" r="6" fill="#fb923c" />
    <path d="M182 108 L190 132 L152 162 M190 132 L228 164" fill="none" stroke="#facc15" strokeWidth="2.2" />

    {/* Tricuspid (3 cusps - viewer's left) */}
    <path d="M138 108 L148 122 L158 108 L168 122" fill="none" stroke="#06b6d4" strokeWidth="3" />
    {/* Bicuspid / Mitral (2 cusps - viewer's right) */}
    <path d="M214 108 L226 122 L238 108" fill="none" stroke="#10b981" strokeWidth="3" />

    <SvgCallout x={72} y={40} tx={130} ty={68} letter="A" label="SA নোড (পেসমেকার)" sublabel="ডান অলিন্দের প্রাচীর" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={72} y={156} tx={148} ty={116} letter="B" label="ট্রাইকাসপিড (৩ কাস্প)" sublabel="ডান অলিন্দ-নিলয়" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={76} tx={230} ty={112} letter="C" label="বাইকাসপিড / মাইট্রাল" sublabel="বাম পাশে (২ কাস্প)" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={178} tx={246} ty={162} letter="D" label="বাম নিলয় (সবচেয়ে পুরু)" sublabel="সারা দেহে পাম্প করে" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const CardiacCycleSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="০.৮ সেকেন্ডের কার্ডিয়াক চক্রের বৃত্তাকার চিত্র">
    {/* Outer Ring = Atria (0.1s systole + 0.7s diastole) */}
    <circle cx="190" cy="116" r="68" fill="none" stroke="#06b6d4" strokeWidth="14" strokeOpacity="0.28" />
    {/* Atrial systole arc (45 deg = 1/8 of circle) */}
    <path d="M190 48 A68 68 0 0 1 238 68" fill="none" stroke="#f59e0b" strokeWidth="14" strokeLinecap="butt" />

    {/* Inner Ring = Ventricles (0.3s systole + 0.5s diastole) */}
    <circle cx="190" cy="116" r="46" fill="none" stroke="#10b981" strokeWidth="14" strokeOpacity="0.28" />
    {/* Ventricular systole arc (135 deg = 3/8 of circle) */}
    <path d="M222 83 A46 46 0 0 1 190 162" fill="none" stroke="#ef4444" strokeWidth="14" strokeLinecap="butt" />

    <text x="190" y="112" textAnchor="middle" fontSize="14" fontWeight="700" className="font-mono fill-slate-900">0.8s</text>
    <text x="190" y="128" textAnchor="middle" fontSize="9.5" className="fill-stone-600">৭৫ বার/মিনিট</text>

    <SvgCallout x={300} y={36} tx={218} ty={56} letter="A" label="অলিন্দের সিস্টোল" sublabel="০.১ সেকেন্ড" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={74} y={62} tx={134} ty={82} letter="B" label="অলিন্দের ডায়াস্টোল" sublabel="০.৭ সেকেন্ড (৪× MAT)" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={304} y={182} tx={226} ty={140} letter="C" label="নিলয়ের সিস্টোল" sublabel="০.৩ সেকেন্ড" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={184} tx={154} ty={146} letter="D" label="নিলয়ের ডায়াস্টোল" sublabel="০.৫ সেকেন্ড" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BloodPhLymphSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 205" className="w-full h-auto" role="img" aria-label="রক্তের pH ও লসিকা তুলনা চিত্র">
    {/* pH Scale Bar */}
    <rect x="28" y="32" width="324" height="22" rx="11" fill="url(#phGrad)" />
    <defs>
      <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#ef4444" />
        <stop offset="50%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#3b82f6" />
      </linearGradient>
    </defs>
    <circle cx="204" cy="43" r="9" fill="#0b1120" stroke="#fef08a" strokeWidth="2.5" />
    <text x="204" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="font-mono fill-emerald-600">pH = 7.4 (৭.৩৫–৭.৪৫)</text>

    <SvgCallout x={98} y={108} tx={204} ty={54} letter="A" label="রক্ত সামান্য ক্ষারীয়" sublabel="গ্লুকোজ: mg/dL ÷ ১৮" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={108} letter="B" label="লসিকা (১.০১৫১)" sublabel="অণুচক্রিকা ও RBC নেই!" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={170} letter="C" label="অ্যান্টিজেন = RBC ঝিল্লি · অ্যান্টিবডি = প্লাজমা" sublabel="টাইরোসিন প্লাজমা প্রোটিন নয়" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BloodClottingSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="রক্ত তঞ্চন ক্যাসকেড চিত্র">
    <rect x="22" y="24" width="102" height="36" rx="8" fill="#f59e0b" fillOpacity="0.2" stroke="#f59e0b" strokeWidth="2" />
    <text x="73" y="46" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-amber-700">থ্রম্বোপ্লাস্টিন + Ca²⁺</text>

    <rect x="148" y="24" width="84" height="36" rx="8" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="2" />
    <text x="190" y="46" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-cyan-700">প্রোথ্রম্বিন → থ্রম্বিন</text>

    <rect x="256" y="24" width="102" height="36" rx="8" fill="#ef4444" fillOpacity="0.2" stroke="#ef4444" strokeWidth="2" />
    <text x="307" y="46" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-red-600">ফাইব্রিনোজেন → জালক</text>

    <line x1="126" y1="42" x2="146" y2="42" stroke="#f59e0b" strokeWidth="2.5" />
    <line x1="234" y1="42" x2="254" y2="42" stroke="#06b6d4" strokeWidth="2.5" />

    <SvgCallout x={98} y={110} tx={73} ty={60} letter="A" label="৪ মূল উপাদান + Ca²⁺" sublabel="অ্যালবুমিন নয়!" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={110} tx={307} ty={60} letter="B" label="ফাইব্রিনোজেন (যকৃত)" sublabel="ফাইব্রিন জালক তৈরি" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={98} y={176} letter="C" label="সেরোটোনিন" sublabel="রক্তনালি সংকুচিত করে" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={176} letter="D" label="রক্তক্ষরণ ১–৪ মি." sublabel="তঞ্চন কাল ৩–৮ মি." color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HeartDiseaseToolsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="হৃদরোগ, LDL প্লাক ও এনজিওপ্লাস্টি চিত্র">
    {/* Blocked artery with LDL plaque */}
    <rect x="26" y="34" width="328" height="44" rx="22" fill="#ef4444" fillOpacity="0.16" stroke="#ef4444" strokeWidth="2.2" />
    {/* Yellow LDL plaque */}
    <path d="M98 36 Q132 58 168 36 Z" fill="#facc15" />
    <path d="M104 76 Q136 58 172 76 Z" fill="#facc15" />
    {/* Stent mesh on right */}
    <rect x="236" y="42" width="70" height="28" rx="6" fill="none" stroke="#06b6d4" strokeWidth="2" strokeDasharray="5 3" />
    <text x="271" y="60" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-cyan-700">স্টেন্ট / বেলুন</text>

    <SvgCallout x={100} y={128} tx={134} ty={66} letter="A" label="LDL (Bad Cholesterol)" sublabel="Atherosclerosis প্লাক" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={128} tx={271} ty={70} letter="B" label="এনজিওপ্লাস্টি" sublabel="সরু ধমনি প্রশস্তকরণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={182} letter="C" label="ইসিজি ও অক্সিমিটার" sublabel="প্রাথমিক পরীক্ষা ও SpO2" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={182} letter="D" label="বাইপাস (হৃদ-ফুসফুস)" sublabel="স্ট্রোক = মস্তিষ্কের রোগ!" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const CirculationPathsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="পালমোনারি বনাম সিস্টেমিক সংবহন চিত্র">
    {/* Lungs top */}
    <rect x="136" y="16" width="108" height="32" rx="10" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="2" />
    <text x="190" y="36" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-cyan-700">ফুসফুস (পালমোনারি)</text>

    {/* Heart center */}
    <rect x="144" y="88" width="92" height="42" rx="10" fill="#ef4444" fillOpacity="0.22" stroke="#ef4444" strokeWidth="2" />
    <text x="190" y="113" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-red-600">হৃৎপিণ্ড</text>

    {/* Body / Liver bottom */}
    <rect x="128" y="166" width="124" height="32" rx="10" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2" />
    <text x="190" y="186" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-emerald-700">সারা দেহ (সর্বাধিক যকৃতে)</text>

    {/* Loops */}
    <path d="M162 88 V32 H136" fill="none" stroke="#3b82f6" strokeWidth="2.5" />
    <path d="M244 32 H218 V88" fill="none" stroke="#ef4444" strokeWidth="2.5" />
    <path d="M218 130 V182 H252" fill="none" stroke="#ef4444" strokeWidth="2.5" />
    <path d="M128 182 H162 V130" fill="none" stroke="#3b82f6" strokeWidth="2.5" />

    <SvgCallout x={72} y={64} tx={160} ty={60} letter="A" label="পালমোনারি ধমনি" sublabel="ডান নিলয় → CO2 রক্ত" color="#3b82f6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={64} tx={220} ty={60} letter="B" label="পালমোনারি শিরা" sublabel="বাম অলিন্দ → O2 রক্ত" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={154} tx={220} ty={156} letter="C" label="মহাধমনি (সিস্টেমিক)" sublabel="বাম নিলয় থেকে সারা দেহে" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={72} y={154} tx={160} ty={156} letter="D" label="শিরা (পাতলা প্রাচীর)" sublabel="অস্থিতিস্থাপক · কপাটিকা" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
