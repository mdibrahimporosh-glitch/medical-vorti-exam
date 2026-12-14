import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const HumanBrainSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="মানবমস্তিষ্কের অংশ ও ভেন্ট্রিকল চিত্র">
    {/* Cerebrum outer silhouette */}
    <path
      d="M72 126 C56 90, 74 36, 134 28 C186 22, 240 44, 244 88 C246 112, 232 130, 210 132 C192 132, 168 124, 148 126 C116 130, 82 146, 72 126 Z"
      fill="#06b6d4"
      fillOpacity="0.22"
      stroke="#06b6d4"
      strokeWidth="2.4"
    />
    {/* Gyri folds */}
    <path d="M98 68 Q124 54 148 68 T198 66" fill="none" stroke="#0891b2" strokeWidth="1.6" opacity="0.65" />
    <path d="M92 94 Q120 82 146 94 T202 92" fill="none" stroke="#0891b2" strokeWidth="1.6" opacity="0.65" />

    {/* Diencephalon / Thalamus + Hypothalamus core */}
    <ellipse cx="156" cy="108" rx="22" ry="15" fill="#f59e0b" fillOpacity="0.4" stroke="#f59e0b" strokeWidth="2.2" />
    <circle cx="144" cy="120" r="8" fill="#ef4444" opacity="0.85" />

    {/* Cerebellum (back-bottom) */}
    <path d="M188 134 C226 124, 250 152, 234 176 C218 196, 186 184, 180 162 Z" fill="#10b981" fillOpacity="0.35" stroke="#10b981" strokeWidth="2.4" />
    <path d="M196 154 L224 146 M198 164 L226 164 M196 172 L218 176" stroke="#059669" strokeWidth="1.5" />

    {/* Pons & Medulla Oblongata */}
    <path d="M150 132 C142 144, 146 158, 158 164 L162 212 L182 212 L180 162 C180 144, 174 132, 164 130 Z" fill="#8b5cf6" fillOpacity="0.32" stroke="#8b5cf6" strokeWidth="2.2" />

    <SvgCallout x={294} y={36} tx={206} ty={56} letter="A" label="সেরেব্রাম (পার্শ্বীয় ভেন্ট্রিকল)" sublabel="বুদ্ধি · স্মৃতি · চিন্তা" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={176} tx={144} ty={118} letter="B" label="হাইপোথ্যালামাস" sublabel="৩য় ভেন্ট্রিকল · ক্ষুধা-তাপ" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={146} tx={226} ty={158} letter="C" label="সেরেবেলাম" sublabel="দেহের ভারসাম্য রক্ষা" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={286} y={206} tx={176} ty={194} letter="D" label="মেডুলা অবলংগাটা" sublabel="৪র্থ ভেন্ট্রিকল · শ্বাস-পরিপাক" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const EndocrineGlandsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="মানবদেহের ৮টি অন্তঃক্ষরা গ্রন্থির অবস্থান ম্যাপ">
    {/* Minimal anatomical silhouette center */}
    <circle cx="190" cy="36" r="22" className="fill-slate-300/40" stroke="#64748b" strokeWidth="1.5" />
    <path d="M174 58 L206 58 L224 88 L216 210 L164 210 L156 88 Z" className="fill-slate-300/35" stroke="#64748b" strokeWidth="1.5" />

    {/* Pituitary */}
    <circle cx="190" cy="38" r="5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1.5" />
    {/* Thyroid & Parathyroid */}
    <path d="M180 68 Q190 76 200 68 Q198 80 190 78 Q182 80 180 68 Z" fill="#10b981" />
    <circle cx="182" cy="72" r="2" fill="#fef08a" />
    <circle cx="198" cy="72" r="2" fill="#fef08a" />
    {/* Thymus */}
    <ellipse cx="190" cy="100" rx="11" ry="8" fill="#06b6d4" opacity="0.85" />
    {/* Adrenal pair */}
    <polygon points="172,136 180,126 184,138" fill="#ef4444" />
    <polygon points="208,136 200,126 196,138" fill="#ef4444" />
    {/* Pancreas */}
    <ellipse cx="192" cy="158" rx="16" ry="6" fill="#8b5cf6" opacity="0.85" />
    {/* Gonads */}
    <circle cx="180" cy="192" r="5" fill="#ec4899" />
    <circle cx="200" cy="192" r="5" fill="#ec4899" />

    <SvgCallout x={78} y={36} tx={184} ty={38} letter="A" label="পিটুইটারি (সবচেয়ে ছোট)" sublabel="পশ্চাৎ: অক্সিটোসিন ও ADH" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={66} tx={200} ty={72} letter="B" label="থাইরয়েড ও প্যারাথাইরয়েড" sublabel="অন্তঃক্ষরা · Ca²⁺ বিপাক" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={108} tx={178} ty={100} letter="C" label="থাইমাস গ্রন্থি" sublabel="ক্ষরণকাল আজীবন নয়" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={142} tx={208} ty={134} letter="D" label="অ্যাড্রেনাল গ্রন্থি" sublabel="অ্যালডোস্টেরন · অ্যাড্রেনালিন" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={86} y={188} tx={176} ty={158} letter="E" label="অগ্ন্যাশয় ও জননগ্রন্থি" sublabel="ইনসুলিন · প্রজেস্টেরন" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const CranialNervesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label="১২ জোড়া করোটিক স্নায়ু প্রকৃতি ম্যাপ">
    <rect x="12" y="12" width="112" height="196" rx="10" fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeWidth="1.8" />
    <rect x="134" y="12" width="112" height="196" rx="10" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="1.8" />
    <rect x="256" y="12" width="112" height="196" rx="10" fill="#8b5cf6" fillOpacity="0.1" stroke="#8b5cf6" strokeWidth="1.8" />

    <text x="68" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-cyan-700">সংবেদী (৩টি)</text>
    <text x="190" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-emerald-700">চেষ্টীয় (৫টি)</text>
    <text x="312" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-violet-700">মিশ্র (৪টি)</text>

    <text x="68" y="54" textAnchor="middle" fontSize="11" className="font-mono font-bold fill-cyan-600">I · II · VIII</text>
    <text x="190" y="54" textAnchor="middle" fontSize="11" className="font-mono font-bold fill-emerald-600">III·IV·VI·XI·XII</text>
    <text x="312" y="54" textAnchor="middle" fontSize="11" className="font-mono font-bold fill-violet-600">V · VII · IX · X</text>

    <SvgCallout x={68} y={118} letter="A" label="I, II, VIII" sublabel="অডিটরি সংবেদী!" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={102} letter="B" label="XII হাইপোগ্লোসাল" sublabel="জিহ্বা সঞ্চালন" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={168} letter="C" label="III অকুলোমোটর" sublabel="প্যারাসিমপ্যাথেটিক" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={312} y={118} letter="D" label="VII ফেসিয়াল" sublabel="স্বাদ ও অভিব্যক্তি" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HumanEyeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="মানবচক্ষুর লম্বচ্ছেদ চিত্র">
    {/* Sclera (outer white layer) */}
    <circle cx="176" cy="116" r="76" fill="#e2e8f0" fillOpacity="0.18" stroke="#64748b" strokeWidth="4.5" />
    {/* Choroid (black melanin middle layer) */}
    <circle cx="176" cy="116" r="69" fill="none" stroke="#334155" strokeWidth="4.5" />
    {/* Retina (inner golden photosensitive layer) */}
    <path d="M142 58 A63 63 0 1 1 142 174" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
    {/* Cornea bulge left */}
    <path d="M108 76 C84 96, 84 136, 108 156" fill="#38bdf8" fillOpacity="0.2" stroke="#38bdf8" strokeWidth="2.8" />
    {/* Iris & Pupil */}
    <line x1="112" y1="84" x2="112" y2="104" stroke="#06b6d4" strokeWidth="5" strokeLinecap="round" />
    <line x1="112" y1="128" x2="112" y2="148" stroke="#06b6d4" strokeWidth="5" strokeLinecap="round" />
    {/* Lens */}
    <ellipse cx="126" cy="116" rx="10" ry="24" fill="#bae6fd" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="2" />
    {/* Fovea / Yellow Spot */}
    <circle cx="239" cy="112" r="6" fill="#facc15" stroke="#fef08a" strokeWidth="2" />
    {/* Optic nerve exit */}
    <path d="M244 130 L274 142 L270 156 L238 144 Z" fill="#f59e0b" fillOpacity="0.45" stroke="#f59e0b" strokeWidth="1.5" />

    <SvgCallout x={78} y={32} tx={138} ty={50} letter="A" label="স্ক্লেরা (সাদা)" sublabel="বাইরের তন্তুময় স্তর" color="#94a3b8" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={64} y={196} tx={112} ty={116} letter="B" label="আইরিস ও পিউপিল" sublabel="আলোর প্রবেশ নিয়ন্ত্রণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={40} tx={222} ty={66} letter="C" label="কোরয়েড (কালো)" sublabel="মেলানিন রঞ্জক" color="#64748b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={300} y={114} tx={244} ty={112} letter="D" label="পীত বিন্দু (রেটিনা)" sublabel="সর্বাধিক আলোক সংবেদী" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HumanEarSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="মানবকর্ণ ও ভেস্টিবুলার যন্ত্রের চিত্র">
    {/* Auditory canal & Tympanum */}
    <path d="M18 112 H100 M18 134 H100" stroke="#94a3b8" strokeWidth="2.5" />
    <ellipse cx="104" cy="123" rx="5" ry="18" fill="#f43f5e" fillOpacity="0.45" stroke="#f43f5e" strokeWidth="2" />

    {/* Middle ear ossicles: Malleus, Incus, Stapes */}
    <line x1="108" y1="120" x2="128" y2="106" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
    <line x1="128" y1="106" x2="150" y2="118" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
    <path d="M150 118 L174 114 M150 118 L174 124 M174 112 L174 126" stroke="#d97706" strokeWidth="3" strokeLinecap="round" />
    {/* Oval window */}
    <ellipse cx="179" cy="119" rx="4" ry="10" fill="#10b981" />

    {/* Semicircular canals (Vestibular apparatus) */}
    <path d="M196 106 C188 64, 232 54, 230 98" fill="none" stroke="#06b6d4" strokeWidth="6" strokeLinecap="round" />
    <path d="M214 102 C226 68, 266 76, 242 110" fill="none" stroke="#22d3ee" strokeWidth="5" strokeLinecap="round" />
    <circle cx="204" cy="108" r="10" fill="#06b6d4" fillOpacity="0.3" stroke="#06b6d4" strokeWidth="2" />

    {/* Cochlea spiral */}
    <path d="M222 128 C252 120, 272 146, 254 166 C238 180, 214 168, 222 148 C228 136, 244 140, 240 152" fill="none" stroke="#8b5cf6" strokeWidth="6" strokeLinecap="round" />

    <SvgCallout x={88} y={44} tx={132} ty={108} letter="A" label="ম্যালিয়াস-ইনকাস-স্টেপিস" sublabel="মধ্যকর্ণের ৩ অস্থি" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={112} y={196} tx={179} ty={128} letter="B" label="ফ্যানেস্ট্রা ওভালিস" sublabel="স্টেপিস সংযোগস্থল" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={54} tx={236} ty={78} letter="C" label="ভেস্টিবুলার ও ক্যুপুলা" sublabel="দেহের ভারসাম্য রক্ষা" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={304} y={182} tx={254} ty={160} letter="D" label="ককলিয়া (শ্রবণ)" sublabel="অর্গান অব কর্টি" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const EntericNervousSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 205" className="w-full h-auto" role="img" aria-label="নিউরন ও এন্টেরিক স্নায়ুতন্ত্র চিত্র">
    {/* Stylized neuron + gut plexus */}
    <circle cx="88" cy="78" r="20" fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeWidth="2.2" />
    <circle cx="88" cy="78" r="7" fill="#06b6d4" />
    {/* Axon with myelin sheaths */}
    <line x1="108" y1="78" x2="296" y2="78" stroke="#38bdf8" strokeWidth="3" />
    <rect x="128" y="69" width="38" height="18" rx="6" fill="#10b981" fillOpacity="0.4" stroke="#10b981" strokeWidth="1.8" />
    <rect x="180" y="69" width="38" height="18" rx="6" fill="#10b981" fillOpacity="0.4" stroke="#10b981" strokeWidth="1.8" />
    <rect x="232" y="69" width="38" height="18" rx="6" fill="#10b981" fillOpacity="0.4" stroke="#10b981" strokeWidth="1.8" />

    <SvgCallout x={98} y={148} tx={88} ty={98} letter="A" label="এক্টোডার্ম উৎস" sublabel="স্নায়ুতন্ত্রের ভ্রূণীয় স্তর" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={200} y={32} tx={198} ty={68} letter="B" label="মায়েলিন (মেলানিন নয়!)" sublabel="সোয়ান কোষ নির্মিত" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={148} tx={296} ty={82} letter="C" label="এন্টেরিক স্নায়ুতন্ত্র" sublabel="মানুষের দ্বিতীয় মস্তিষ্ক" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
