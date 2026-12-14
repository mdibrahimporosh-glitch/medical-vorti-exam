import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const GlycolysisKrebsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="গ্লাইকোলাইসিস, অ্যাসিটাইল CoA ও ক্রেবস চক্র চিত্র">
    {/* Cytoplasm zone */}
    <rect x="8" y="10" width="124" height="210" rx="12" className="fill-cyan-500/10" stroke="#06b6d4" strokeOpacity="0.4" />
    <text x="70" y="27" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-cyan-700">সাইটোপ্লাজম</text>

    {/* Mitochondria bean shape */}
    <rect x="150" y="14" width="222" height="202" rx="44" className="fill-emerald-500/10" stroke="#10b981" strokeWidth="2.4" />
    <path d="M174 44 C196 44, 196 64, 218 64 C240 64, 240 44, 262 44 C284 44, 284 64, 306 64 C328 64, 344 52, 348 80" fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="2" />
    <text x="262" y="32" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-700">মাইটোকন্ড্রিয়া</text>

    {/* Glycolysis Box */}
    <rect x="26" y="48" width="88" height="32" rx="8" fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeWidth="1.6" />
    <text x="70" y="68" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-900">গ্লুকোজ → পাইরুভেট</text>

    {/* Link Arrow */}
    <line x1="114" y1="64" x2="178" y2="96" stroke="#f59e0b" strokeWidth="2.4" />
    <circle cx="178" cy="98" r="14" fill="#f59e0b" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="2" />
    <text x="178" y="102" textAnchor="middle" fontSize="9" fontWeight="700" className="fill-amber-700">2C</text>

    {/* Krebs Cycle Ring */}
    <circle cx="258" cy="116" r="30" fill="none" stroke="#10b981" strokeWidth="3.2" strokeDasharray="16 5" />
    <text x="258" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-emerald-700">TCA</text>
    <text x="258" y="126" textAnchor="middle" fontSize="8.5" className="fill-stone-600">ম্যাট্রিক্স</text>

    {/* ETC Bar */}
    <rect x="314" y="88" width="44" height="58" rx="8" fill="#8b5cf6" fillOpacity="0.25" stroke="#8b5cf6" strokeWidth="1.8" />
    <text x="336" y="114" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-violet-700">ETC</text>
    <text x="336" y="128" textAnchor="middle" fontSize="8.5" className="fill-stone-600">ক্রিস্টি</text>

    <SvgCallout x={70} y={142} tx={70} ty={82} letter="A" label="গ্লাইকোলাইসিস" sublabel="O2 লাগে না · বস: PFK" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={166} y={192} tx={178} ty={114} letter="B" label="অ্যাসিটাইল CoA" sublabel="সংযোগকারী যৌগ" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={256} y={66} tx={258} ty={86} letter="C" label="ক্রেবস চক্র" sublabel="মাইটোকন্ড্রিয়ার ম্যাট্রিক্স" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={188} tx={336} ty={146} letter="D" label="ETC (ক্রিস্টি)" sublabel="সর্বাধিক ATP" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const MineralAbsorptionSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 215" className="w-full h-auto" role="img" aria-label="খনিজ লবণ পরিশোষণ ও আয়ন প্রবাহ চিত্র">
    {/* Root hair membrane */}
    <path d="M18 110 H120 C140 110, 148 56, 174 56 H364" fill="none" stroke="#10b981" strokeWidth="3.5" />
    <rect x="174" y="60" width="186" height="140" rx="10" className="fill-emerald-500/8" />
    <text x="266" y="78" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-700">মূলরোম কোষের ভেতর</text>
    {/* Ion circles */}
    <circle cx="76" cy="54" r="16" fill="#06b6d4" fillOpacity="0.25" stroke="#06b6d4" strokeWidth="2" />
    <text x="76" y="58" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-cyan-700">K⁺</text>
    <circle cx="122" cy="54" r="16" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="2" />
    <text x="122" y="58" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-emerald-700">NO₃⁻</text>

    <SvgCallout x={92} y={142} tx={78} ty={70} letter="A" label="দ্রুততম K⁺ ও NO₃⁻" sublabel="আয়ন হিসেবে শোষণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={268} y={108} letter="B" label="লুনডেগর (সক্রিয়)" sublabel="সাইটোক্রোম পাম্প · ATP" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={268} y={150} letter="C" label="৮ মাইক্রোমৌল" sublabel="Zn, Cu, Mn, B, Mo, Fe, Cl, Ni" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={268} y={190} letter="D" label="বাধা দেয় Mg²⁺" sublabel="ফসফরাস অভাবে পাতা ঝরে" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ZSchemeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="Z-স্কিম ফটোফসফরাইলেশন চিত্র">
    {/* Z-shape energy path */}
    <polyline points="62,168 62,64 188,128 242,48 326,84" fill="none" stroke="#06b6d4" strokeWidth="3.2" strokeLinejoin="round" />
    {/* Cyclic loop dashed */}
    <path d="M248 56 C272 90, 272 126, 224 134" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
    <text x="278" y="122" fontSize="9" fontWeight="700" className="fill-amber-600">চক্রীয় (শুধু ATP)</text>

    {/* PS-II & PS-I nodes */}
    <rect x="34" y="156" width="56" height="28" rx="8" fill="#10b981" />
    <text x="62" y="174" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0b1120">PS-II</text>

    <rect x="160" y="114" width="56" height="28" rx="8" fill="#06b6d4" />
    <text x="188" y="132" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0b1120">PS-I</text>

    {/* Water splitting */}
    <text x="20" y="206" fontSize="9.5" fontWeight="700" className="fill-emerald-700">H₂O → O₂↑</text>
    {/* PQ dot */}
    <circle cx="122" cy="95" r="7" fill="#f59e0b" />

    <SvgCallout x={108} y={202} tx={62} ty={184} letter="A" label="PS-II (P680)" sublabel="পানি ভাঙে · O₂ নির্গমন" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={128} y={40} tx={122} ty={88} letter="B" label="প্লাস্টোকুইনন (PQ)" sublabel="চলনশীল লিপিড বাহক" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={244} y={176} tx={196} ty={142} letter="C" label="PS-I (P700)" sublabel="অতি লাল আলো শোষণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={306} y={44} tx={324} ty={82} letter="D" label="ATP + NADPH₂" sublabel="আত্মীকরণ শক্তি" color="#8b5cf6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const AnaerobicFermentationSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="অবাত শ্বসন বনাম ফার্মেন্টেশন চিত্র">
    {/* Cell boundary */}
    <rect x="16" y="18" width="166" height="178" rx="16" fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeWidth="2.2" />
    <text x="99" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-cyan-700">জীবিত কোষের ভেতর</text>

    {/* Outside cell */}
    <rect x="198" y="18" width="166" height="178" rx="16" fill="#f59e0b" fillOpacity="0.1" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 3" />
    <text x="281" y="38" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-amber-700">কোষের বাইরে (বহিঃকোষীয়)</text>

    <SvgCallout x={99} y={84} letter="A" label="অবাত শ্বসন" sublabel="মাত্র ২ পর্যায় · O2 নেই" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={99} y={150} letter="B" label="নিট ২ ATP" sublabel="ইথাইল অ্যালকোহল + CO2" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={281} y={84} letter="C" label="ফার্মেন্টেশন" sublabel="কোষের বাইরে ঘটে!" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={281} y={150} letter="D" label="জাইমেজ এনজাইম" sublabel="Climacteric rise = ফল পাকা" color="#ef4444" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const StomataOpenCloseSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 230" className="w-full h-auto" role="img" aria-label="খোলা ও বন্ধ পত্ররন্ধ্রের চিত্র">
    {/* Open stomata (Left) */}
    <text x="116" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-emerald-700">খোলা পত্ররন্ধ্র (দিন · নীল আলো)</text>
    {/* Left guard cell */}
    <path d="M114 44 C76 44, 62 106, 114 148 C98 118, 98 74, 114 44 Z" fill="#10b981" fillOpacity="0.32" stroke="#10b981" strokeWidth="2.4" />
    {/* Thick inner wall */}
    <path d="M114 46 C98 74, 98 118, 114 146" fill="none" stroke="#047857" strokeWidth="4.2" />
    {/* Right guard cell */}
    <path d="M126 44 C164 44, 178 106, 126 148 C142 118, 142 74, 126 44 Z" fill="#10b981" fillOpacity="0.32" stroke="#10b981" strokeWidth="2.4" />
    <path d="M126 46 C142 74, 142 118, 126 146" fill="none" stroke="#047857" strokeWidth="4.2" />
    {/* Chloroplasts */}
    <circle cx="88" cy="78" r="4" fill="#059669" />
    <circle cx="86" cy="108" r="4" fill="#059669" />
    <circle cx="152" cy="78" r="4" fill="#059669" />
    <circle cx="154" cy="108" r="4" fill="#059669" />

    {/* Closed stomata (Right) */}
    <text x="304" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-stone-600">বন্ধ পত্ররন্ধ্র (রাত)</text>
    <path d="M302 52 C280 56, 276 116, 302 134 Z" fill="#64748b" fillOpacity="0.28" stroke="#64748b" strokeWidth="2" />
    <path d="M306 52 C328 56, 332 116, 306 134 Z" fill="#64748b" fillOpacity="0.28" stroke="#64748b" strokeWidth="2" />

    <SvgCallout x={70} y={182} tx={84} ty={114} letter="A" label="রক্ষীকোষ" sublabel="K⁺ ঢুকে রসস্ফীত" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={216} y={76} tx={138} ty={92} letter="B" label="পুরু অন্তঃপ্রাচীর" sublabel="ভেতরের প্রাচীর পুরু" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={208} y={142} tx={120} ty={98} letter="C" label="খোলা রন্ধ্র" sublabel="নীল আলো · অভিস্রবণ চাপ" color="#3b82f6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={196} letter="D" label="১,০০০–৬০,০০০/cm²" sublabel="আর্দ্রতা কমলে প্রস্বেদন +" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const DiffusionOsmosisSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 205" className="w-full h-auto" role="img" aria-label="ব্যাপন ও অভিস্রবণ চিত্র">
    <rect x="20" y="24" width="340" height="106" rx="12" className="fill-cyan-500/8" stroke="#06b6d4" strokeOpacity="0.4" />
    {/* Semipermeable membrane middle */}
    <line x1="190" y1="24" x2="190" y2="130" stroke="#10b981" strokeWidth="4" strokeDasharray="8 4" />
    {/* Water molecules left (high solvent) -> right */}
    <circle cx="62" cy="58" r="6" fill="#38bdf8" />
    <circle cx="96" cy="78" r="6" fill="#38bdf8" />
    <circle cx="68" cy="100" r="6" fill="#38bdf8" />
    <circle cx="122" cy="60" r="6" fill="#38bdf8" />
    {/* Solute right */}
    <circle cx="256" cy="60" r="9" fill="#f59e0b" />
    <circle cx="298" cy="88" r="9" fill="#f59e0b" />
    <circle cx="246" cy="102" r="9" fill="#f59e0b" />
    <line x1="138" y1="78" x2="230" y2="78" stroke="#06b6d4" strokeWidth="3" />

    <SvgCallout x={100} y={168} tx={190} ty={110} letter="A" label="অর্ধভেদ্য পর্দা" sublabel="অভেদ্য হলে ঘটে না!" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={168} tx={210} ty={78} letter="B" label="শুধু দ্রাবক (পানি)" sublabel="প্রোটোপ্লাজমে পানি গ্রহণ" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const C4VsC3Svg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 210" className="w-full h-auto" role="img" aria-label="C3 বনাম C4 চক্র তুলনা চিত্র">
    <rect x="12" y="16" width="170" height="178" rx="12" fill="#06b6d4" fillOpacity="0.1" stroke="#06b6d4" strokeWidth="2" />
    <rect x="198" y="16" width="170" height="178" rx="12" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="2" />
    <text x="97" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-cyan-700">C3 (ক্যালভিন চক্র)</text>
    <text x="283" y="38" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-emerald-700">C4 (হ্যাচ-স্ল্যাক)</text>

    <SvgCallout x={97} y={84} letter="A" label="গ্রহীতা: RuBP" sublabel="প্রথম যৌগ: 3-PGA" color="#06b6d4" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={97} y={150} letter="B" label="তাপমাত্রা ১০–২৫°C" sublabel="ধান, গম, আম" color="#3b82f6" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={283} y={84} letter="C" label="গ্রহীতা: PEP" sublabel="প্রথম যৌগ: 4C OAA" color="#10b981" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={283} y={150} letter="D" label="তাপমাত্রা ৩০–৪৫°C" sublabel="ভুট্টা, আখ · ক্র্যাঞ্জ অ্যানাটমি" color="#f59e0b" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
