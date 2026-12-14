import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const PlasmodiumCycleSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="Plasmodium দ্বি-পোষক জীবনচক্র চিত্র">
    {/* Split Host Zones */}
    <rect x="8" y="8" width="176" height="214" rx="12" className="fill-emerald-500/8" stroke="#10b981" strokeOpacity="0.35" />
    <rect x="196" y="8" width="176" height="214" rx="12" className="fill-cyan-500/8" stroke="#06b6d4" strokeOpacity="0.35" />

    <text x="96" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-emerald-700">
      মানবদেহ (মাধ্যমিক · অযৌন)
    </text>
    <text x="284" y="25" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-cyan-700">
      স্ত্রী Anopheles (মুখ্য · যৌন)
    </text>

    {/* Liver icon */}
    <path d="M52 78 C52 60, 128 58, 132 76 C134 94, 102 104, 74 100 C58 98, 52 90, 52 78 Z" fill="#b45309" opacity="0.88" />
    <circle cx="84" cy="78" r="5" fill="#fde68a" />
    <circle cx="100" cy="82" r="4" fill="#fde68a" />

    {/* RBC icon */}
    <ellipse cx="94" cy="166" rx="34" ry="22" fill="#dc2626" opacity="0.9" />
    <ellipse cx="94" cy="166" rx="16" ry="9" fill="#991b1b" />
    {/* Schizont dots inside RBC */}
    <circle cx="80" cy="158" r="3" fill="#fef08a" />
    <circle cx="108" cy="162" r="3" fill="#fef08a" />
    <circle cx="96" cy="176" r="3" fill="#fef08a" />

    {/* Mosquito stylized icon */}
    <ellipse cx="286" cy="126" rx="36" ry="16" fill="#0e7490" opacity="0.9" />
    <circle cx="246" cy="120" r="10" fill="#06b6d4" />
    <line x1="236" y1="120" x2="216" y2="112" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="290" cy="103" rx="22" ry="8" fill="#67e8f9" opacity="0.55" transform="rotate(-18 290 103)" />
    <ellipse cx="296" cy="108" rx="18" ry="6" fill="#a5f3fc" opacity="0.45" transform="rotate(-8 296 108)" />
    {/* Oocyst dots in gut */}
    <circle cx="276" cy="126" r="3.5" fill="#fde047" />
    <circle cx="290" cy="124" r="3.5" fill="#fde047" />
    <circle cx="302" cy="128" r="3.5" fill="#fde047" />

    {/* Cycle Arrows */}
    <defs>
      <marker id="arr-em" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <polygon points="0 0, 7 3.5, 0 7" fill="#10b981" />
      </marker>
      <marker id="arr-cy" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
        <polygon points="0 0, 7 3.5, 0 7" fill="#06b6d4" />
      </marker>
    </defs>
    {/* Mosquito -> Human (Sporozoite) */}
    <path d="M235 66 Q188 46 135 66" fill="none" stroke="#f59e0b" strokeWidth="2.2" markerEnd="url(#arr-em)" />
    {/* Liver -> RBC */}
    <path d="M94 104 L94 138" fill="none" stroke="#10b981" strokeWidth="2" markerEnd="url(#arr-em)" />
    {/* RBC -> Mosquito */}
    <path d="M132 174 Q190 198 252 152" fill="none" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arr-cy)" />

    <SvgCallout x={190} y={44} tx={186} ty={56} letter="A" label="স্পোরোজয়েট" sublabel="মাকু আকৃতি · প্রবেশ" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={95} y={118} tx={95} ty={88} letter="B" label="হেপাটিক সাইজোগনি" sublabel="যকৃত (জ্বর নেই)" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={95} y={202} tx={95} ty={184} letter="C" label="এরিথ্রোসাইটিক" sublabel="RBC · সাইজন্ট ও জ্বর" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={284} y={188} tx={286} ty={142} letter="D" label="গ্যামিটোগনি-স্পোরোগনি" sublabel="মুখ্য পোষক (যৌন)" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const VirusVsBacteriaDiseasesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 220" className="w-full h-auto" role="img" aria-label="ভাইরাস বনাম ব্যাকটেরিয়া রোগের তুলনা চিত্র">
    <rect x="10" y="12" width="172" height="196" rx="12" className="fill-violet-500/10" stroke="#8b5cf6" strokeOpacity="0.4" />
    <rect x="198" y="12" width="172" height="196" rx="12" className="fill-amber-500/10" stroke="#f59e0b" strokeOpacity="0.4" />
    <text x="96" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-violet-700">
      ভাইরাসজনিত রোগ
    </text>
    <text x="284" y="34" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-amber-700">
      ব্যাকটেরিয়া (ফাঁদ!)
    </text>
    {/* Virus spiky circle */}
    <circle cx="96" cy="70" r="18" fill="#7c3aed" opacity="0.85" />
    <circle cx="96" cy="70" r="9" fill="#ddd6fe" opacity="0.4" />
    {/* Bacteria rod */}
    <rect x="256" y="56" width="56" height="26" rx="13" fill="#d97706" opacity="0.85" />
    <path d="M312 69 Q326 60 334 70" stroke="#f59e0b" strokeWidth="2" fill="none" />

    <SvgCallout x={96} y={118} letter="A" label="ডেঙ্গু (IgM · ফ্ল্যাভি)" sublabel="সোয়াইন H1N1 · বার্ড H5N1" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={96} y={168} letter="B" label="গুটি বসন্ত (নির্মূল)" sublabel="হেপাটাইটিস · এইডস · টুংরো" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={284} y={118} letter="C" label="টাইফয়েড জ্বর!" sublabel="ভাইরাস নয় (৩ বার MAT)" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={284} y={168} letter="D" label="কলেরা · যক্ষ্মা" sublabel="গনোরিয়া · ধনুষ্টংকার" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const T2PhageTmvSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="T2 ব্যাকটেরিওফাজ ও TMV চিত্র">
    {/* T2 Phage on left-center */}
    <polygon points="118,24 152,44 152,84 118,104 84,84 84,44" fill="#06b6d4" fillOpacity="0.22" stroke="#06b6d4" strokeWidth="2.5" />
    {/* Coiled double-stranded DNA inside head */}
    <path d="M100 54 C112 42, 128 66, 136 52 C142 64, 102 74, 114 86 C126 88, 134 74, 122 68" fill="none" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" />
    {/* Collar & Sheath */}
    <rect x="108" y="104" width="20" height="8" rx="2" fill="#f59e0b" />
    <rect x="111" y="112" width="14" height="54" rx="3" fill="#0891b2" stroke="#67e8f9" strokeWidth="1.2" />
    {/* Baseplate & Tail fibers */}
    <polygon points="100,166 136,166 130,176 106,176" fill="#f59e0b" />
    <polyline points="104,174 78,194 64,212" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
    <polyline points="110,176 92,198 86,214" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
    <polyline points="132,174 158,194 172,212" fill="none" stroke="#38bdf8" strokeWidth="2.2" />
    <polyline points="126,176 144,198 150,214" fill="none" stroke="#38bdf8" strokeWidth="2.2" />

    {/* TMV rod on right */}
    <rect x="292" y="138" width="66" height="22" rx="10" fill="#8b5cf6" fillOpacity="0.25" stroke="#a78bfa" strokeWidth="2" />
    <path d="M298 149 Q308 141 318 149 T338 149 T352 149" fill="none" stroke="#f472b6" strokeWidth="2.4" />
    <text x="325" y="176" textAnchor="middle" fontSize="9.5" className="fill-stone-600 font-semibold">
      TMV (দণ্ডাকার RNA)
    </text>

    <SvgCallout x={274} y={34} tx={148} ty={44} letter="A" label="প্রোটিন ক্যাপসিড" sublabel="ষড়ভুজ মাথা" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={80} tx={126} ty={66} letter="B" label="দ্বিসূত্রক DNA" sublabel="নিউক্লিক অ্যাসিড" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={238} y={130} tx={126} ty={138} letter="C" label="সংকোচনশীল লেজ" sublabel="কলার ও ফাঁপা নল" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={246} y={204} tx={156} ty={194} letter="D" label="স্পর্শক তন্তু (৬টি)" sublabel="পোষক কোষে সংযুক্তি" color="#38bdf8" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BacteriaStructureSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="আদর্শ ব্যাকটেরিয়ার গঠন চিত্র">
    {/* Capsule outer */}
    <rect x="44" y="54" width="234" height="114" rx="57" fill="#10b981" fillOpacity="0.14" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
    {/* Cell wall */}
    <rect x="54" y="64" width="214" height="94" rx="47" fill="#0f766e" fillOpacity="0.18" stroke="#14b8a6" strokeWidth="2.5" />
    {/* Plasma membrane + Mesosome invagination */}
    <path
      d="M101 72 H221 A39 39 0 0 1 221 150 H164 C156 150 156 130 144 130 C132 130 132 150 124 150 H101 A39 39 0 0 1 101 72 Z"
      fill="#06b6d4"
      fillOpacity="0.14"
      stroke="#38bdf8"
      strokeWidth="2"
    />
    {/* Nucleoid */}
    <path d="M98 104 C108 88, 134 94, 128 112 C122 128, 152 122, 158 104 C164 88, 184 102, 172 116" fill="none" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
    {/* Plasmid ring */}
    <circle cx="218" cy="110" r="15" fill="none" stroke="#f59e0b" strokeWidth="3.5" />
    <circle cx="218" cy="110" r="11" fill="none" stroke="#fde68a" strokeWidth="1.2" strokeDasharray="3 2" />
    {/* Pili hairs */}
    <line x1="78" y1="54" x2="72" y2="40" stroke="#38bdf8" strokeWidth="2" />
    <line x1="114" y1="54" x2="112" y2="38" stroke="#38bdf8" strokeWidth="2" />
    <line x1="196" y1="54" x2="200" y2="38" stroke="#38bdf8" strokeWidth="2" />
    <line x1="102" y1="168" x2="96" y2="182" stroke="#38bdf8" strokeWidth="2" />
    {/* Flagellum */}
    <path d="M278 111 Q306 86 326 112 T368 106" fill="none" stroke="#06b6d4" strokeWidth="3" strokeLinecap="round" />

    <SvgCallout x={98} y={24} tx={88} ty={56} letter="A" label="ক্যাপসুল ও কোষপ্রাচীর" sublabel="পেপটিডোগ্লাইকান" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={118} y={204} tx={144} ty={138} letter="B" label="মেসোজোম" sublabel="শ্বসন অঙ্গাণু" color="#38bdf8" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={286} y={40} tx={226} ty={98} letter="C" label="প্লাজমিড (DNA)" sublabel="বৃত্তাকার · স্থানান্তরযোগ্য" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={196} tx={318} ty={114} letter="D" label="ফ্ল্যাজেলা ও পিলি" sublabel="পিলিন · পেরিট্রাইকাস" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BacterialDiseasesChartSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="ব্যাকটেরিয়াজনিত রোগ ও মূল বৈশিষ্ট্য চিত্র">
    {/* Comma-shaped Vibrio */}
    <path d="M54 70 C54 44, 86 44, 84 72 C82 88, 66 94, 58 84" fill="none" stroke="#10b981" strokeWidth="10" strokeLinecap="round" />
    <path d="M82 54 Q98 40 112 52" fill="none" stroke="#34d399" strokeWidth="2.2" />
    {/* Diplococcus Gonorrhoea */}
    <circle cx="248" cy="68" r="14" fill="#f59e0b" opacity="0.85" />
    <circle cx="272" cy="68" r="14" fill="#f59e0b" opacity="0.85" />

    <SvgCallout x={100} y={124} tx={72} ty={82} letter="A" label="কলেরা (Vibrio)" sublabel="গ্রাম নেগেটিভ · কমা" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={178} letter="B" label="তীব্র ডায়রিয়া" sublabel="মৃত্যুর কারণ: পানিশূন্যতা" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={124} tx={260} ty={82} letter="C" label="গনোরিয়া" sublabel="ব্যাকটেরিয়া যৌনরোগ" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={178} letter="D" label="MDR-TB (যক্ষ্মা)" sublabel="২০১৬ WHO স্বীকৃতি" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const NitrogenBacteriaSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="নাইট্রিফাইং বনাম ডিনাইট্রিফাইং ব্যাকটেরিয়া চিত্র">
    <rect x="20" y="34" width="84" height="36" rx="8" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2" />
    <text x="62" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-emerald-700">NH3 / NO2⁻</text>

    <rect x="148" y="34" width="84" height="36" rx="8" fill="#06b6d4" fillOpacity="0.2" stroke="#06b6d4" strokeWidth="2" />
    <text x="190" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-cyan-700">NO3⁻ (নাইট্রেট)</text>

    <rect x="276" y="34" width="84" height="36" rx="8" fill="#ef4444" fillOpacity="0.2" stroke="#ef4444" strokeWidth="2" />
    <text x="318" y="56" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-red-600">মুক্ত N2 ↑</text>

    <line x1="106" y1="52" x2="144" y2="52" stroke="#10b981" strokeWidth="2.5" />
    <line x1="234" y1="52" x2="272" y2="52" stroke="#ef4444" strokeWidth="2.5" />

    <SvgCallout x={104} y={114} tx={124} ty={56} letter="A" label="Nitrobacter" sublabel="নাইট্রিফাইং (উর্বরতা +)" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={114} tx={254} ty={56} letter="B" label="Pseudomonas" sublabel="ডিনাইট্রিফাইং (উর্বরতা -)" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={104} y={176} letter="C" label="Streptomyces · Bacillus" sublabel="অ্যান্টিবায়োটিক তৈরি করে" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={176} letter="D" label="E. coli (ব্যতিক্রম)" sublabel="অ্যান্টিবায়োটিক বানায় না!" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const EntamoebaVsPlasmodiumSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="Entamoeba histolytica জীবনচক্র চিত্র">
    {/* Trophozoite amoeba shape */}
    <path d="M74 72 C64 52, 92 42, 108 54 C126 48, 136 74, 118 86 C126 102, 96 108, 86 94 C66 96, 60 80, 74 72 Z" fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeWidth="2.2" />
    <circle cx="96" cy="72" r="7" fill="#0891b2" />
    {/* Tetranucleate Cyst */}
    <circle cx="276" cy="74" r="24" fill="#f59e0b" fillOpacity="0.22" stroke="#f59e0b" strokeWidth="2.5" />
    <circle cx="268" cy="66" r="4.5" fill="#d97706" />
    <circle cx="284" cy="66" r="4.5" fill="#d97706" />
    <circle cx="268" cy="82" r="4.5" fill="#d97706" />
    <circle cx="284" cy="82" r="4.5" fill="#d97706" />

    <line x1="138" y1="74" x2="244" y2="74" stroke="#10b981" strokeWidth="2" strokeDasharray="4 3" />

    <SvgCallout x={100} y={136} tx={96} ty={98} letter="A" label="ট্রফোজয়েট" sublabel="সক্রিয় · বৃহদন্ত্রে ক্ষত" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={276} y={136} tx={276} ty={98} letter="B" label="৪-নিউক্লিয়াস সিস্ট" sublabel="সংক্রমণক্ষম দশা" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={186} letter="C" label="ক্রিপ্টোজয়েট অনুপস্থিত!" sublabel="এটি শুধু Plasmodium-এর দশা" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
