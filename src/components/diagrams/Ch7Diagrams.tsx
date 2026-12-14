import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const FluidMosaicCellSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="কোষঝিল্লির ফ্লুইড মোজাইক মডেল">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">কোষঝিল্লি: ফ্লুইড মোজাইক মডেল (Singer &amp; Nicolson, 1972)</text>
    {/* Bilayer schematic */}
    <rect x="28" y="96" width="324" height="58" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="148" y="84" width="44" height="82" rx="10" fill="#fed7aa" stroke="#d97706" strokeWidth="1.8" />
    <path d="M 88 96 L 80 68 L 96 56" fill="none" stroke="#7c3aed" strokeWidth="2.2" />
    <polygon points="248,110 258,125 248,140 238,125" fill="#fde047" stroke="#ca8a04" strokeWidth="1.4" />
    <SvgCallout x={88} y={48} tx={88} ty={66} letter="A" label="গ্লাইকোক্যালিক্স" sublabel="শর্করা শিকল · কোষ শনাক্তকরণ" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={196} tx={78} ty={146} letter="B" label="ফসফোলিপিড বাইলেয়ার" sublabel="পানিগ্রাহী মস্তক + পানিবিকর্ষী লেজ" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={286} y={48} tx={184} ty={98} letter="C" label="ইন্টিগ্রাল প্রোটিন" sublabel="ঝিল্লি ভেদ করে আয়ন/বস্তু পরিবহন" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={278} y={196} tx={248} ty={134} letter="D" label="কোলেস্টেরল" sublabel="প্রাণী কোষঝিল্লির স্থিতিস্থাপকতা" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const MitochondriaChloroplastRibosomeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="মাইটোকন্ড্রিয়া ক্লোরোপ্লাস্ট ও রাইবোসোম">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">অর্ধ-স্বায়ত্তশাসিত অঙ্গাণু ও রাইবোসোম (70S / 80S)</text>
    <ellipse cx="102" cy="84" rx="66" ry="34" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.8" />
    <path d="M 52 84 Q 68 64 84 84 T 116 84 T 148 84" fill="none" stroke="#dc2626" strokeWidth="1.6" />
    <ellipse cx="278" cy="84" rx="66" ry="34" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <rect x="248" y="68" width="22" height="32" rx="4" fill="#34d399" stroke="#047857" strokeWidth="1.2" />
    <rect x="286" y="68" width="22" height="32" rx="4" fill="#34d399" stroke="#047857" strokeWidth="1.2" />
    <SvgCallout x={102} y={152} tx={102} ty={114} letter="A" label="মাইটোকন্ড্রিয়া (ক্রিস্টি)" sublabel="পাওয়ার হাউস · Benda · 70S + DNA" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={278} y={152} tx={278} ty={114} letter="B" label="ক্লোরোপ্লাস্ট (গ্রানা/স্ট্রোমা)" sublabel="কোষের রান্নাঘর · কোয়ান্টোসোম" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={102} y={210} tx={102} ty={192} letter="C" label="70S রাইবোসোম (50+30)" sublabel="আদিকোষ, মাইটোকন্ড্রিয়া, ক্লোরোপ্লাস্ট" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={278} y={210} tx={278} ty={192} letter="D" label="80S রাইবোসোম (60+40)" sublabel="আবরণীবিহীন · প্রকৃতকোষ প্রোটিন ফ্যাক্টরি" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const GolgiLysosomeErSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="গলগি বডি লাইসোসোম ER ও সেন্ট্রিওল">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">গলগি বডি, লাইসোসোম, ER ও সেন্ট্রিওল</text>
    <rect x="18" y="38" width="166" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="38" width="166" height="84" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={56} letter="A" label="গলগি বডি (ট্রাফিক পুলিশ)" sublabel="সিস্টারনি · ডিকটায়োসোম · প্যাকেজিং" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={56} letter="B" label="লাইসোসোম (আত্মঘাতী)" sublabel="De Duve · ৪০+ এনজাইম · RBC-তে নেই" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={156} letter="C" label="মসৃণ বনাম অমসৃণ ER" sublabel="SER = লিপিড · RER = প্রোটিন সংশ্লেষ" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={156} letter="D" label="সেন্ট্রিওল (9+0 বিন্যাস)" sublabel="স্পিন্ডল তন্তু · আবৃতবীজীতে অনুপস্থিত" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const DnaDoubleHelixSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="DNA ডাবল হেলিক্স">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">Watson &amp; Crick DNA ডাবল হেলিক্স (20Å · 34Å · 3.4Å)</text>
    <path d="M 42 92 Q 115 44 190 92 T 338 92" fill="none" stroke="#059669" strokeWidth="4" />
    <path d="M 42 142 Q 115 190 190 142 T 338 142" fill="none" stroke="#d97706" strokeWidth="4" />
    <line x1="115" y1="68" x2="115" y2="166" stroke="#dc2626" strokeWidth="2" strokeDasharray="3 2" />
    <line x1="265" y1="68" x2="265" y2="166" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
    <SvgCallout x={95} y={48} tx={95} ty={78} letter="A" label="সুগার-ফসফেট ব্যাকবোন" sublabel="বিপরীতমুখী (5′→3′ ও 3′→5′)" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={285} y={48} tx={265} ty={90} letter="B" label="পরিপূরক বেস জোড়" sublabel="A=T (২ H-বন্ধন) · G≡C (৩ H-বন্ধন)" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={204} tx={115} ty={156} letter="C" label="হেলিক্স পরিমাপ" sublabel="ব্যাস 20 Å · ১ ঘূর্ণন 34 Å (১০ বেস)" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={204} tx={265} ty={156} letter="D" label="শারগাফের সূত্র" sublabel="A+G = T+C · বেস দূরত্ব 3.4 Å" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const DnaReplicationCodeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="DNA রেপ্লিকেশন ও জেনেটিক কোড">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">রেপ্লিকেশন → ট্রান্সক্রিপশন → ট্রান্সলেশন ও ৬৪ কোডন</text>
    <rect x="24" y="48" width="96" height="44" rx="8" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.6" />
    <text x="72" y="74" textAnchor="middle" fill="#0369a1" fontSize="11" fontWeight="700">DNA</text>
    <line x1="120" y1="70" x2="144" y2="70" stroke="#1c1917" strokeWidth="2" />
    <rect x="144" y="48" width="92" height="44" rx="8" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
    <text x="190" y="74" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="700">mRNA</text>
    <line x1="236" y1="70" x2="260" y2="70" stroke="#1c1917" strokeWidth="2" />
    <rect x="260" y="48" width="96" height="44" rx="8" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
    <text x="308" y="74" textAnchor="middle" fill="#b45309" fontSize="11" fontWeight="700">প্রোটিন</text>
    <SvgCallout x={100} y={136} tx={72} ty={92} letter="A" label="রেপ্লিকেশন এনজাইম" sublabel="হেলিকেজ · পলিমারেজ-III · লাইগেজ" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={136} tx={190} ty={92} letter="B" label="ট্রান্সক্রিপশন ও স্প্লাইসিং" sublabel="নিউক্লিয়াসে · ইন্ট্রন বাদ, এক্সন যুক্ত" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={204} tx={100} ty={184} letter="C" label="প্রারম্ভিক কোডন: AUG" sublabel="মিথিওনিন কোড করে (৬৪ কোডনের শুরু)" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={204} tx={308} ty={92} letter="D" label="সমাপ্তি কোডন (৩টি)" sublabel="UAA, UAG, UGA · কোনো অ্যামিনো অ্যাসিড নয়" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ProkaryoteVsEukaryoteSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="আদিকোষ বনাম প্রকৃতকোষ ও অপেরন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">আদিকোষ বনাম প্রকৃতকোষ এবং অপেরন মডেল</text>
    <rect x="20" y="38" width="160" height="92" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="200" y="38" width="160" height="92" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="20" y="148" width="340" height="74" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <SvgCallout x={100} y={84} tx={100} ty={56} letter="A" label="আদিকোষ (Prokaryote)" sublabel="70S · বৃত্তাকার DNA · অ্যামাইটোসিস" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={84} tx={280} ty={56} letter="B" label="প্রকৃতকোষ (Eukaryote)" sublabel="80S · হিস্টোনযুক্ত DNA · মাইটোসিস" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={105} y={185} tx={105} ty={162} letter="C" label="অপেরন (Jacob-Monod)" sublabel="রেগুলেটর · প্রোমোটার · অপারেটর" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={275} y={185} tx={275} ty={162} letter="D" label="জিনের একক" sublabel="সিস্ট্রন (কাজ) · মিউটন · রেকন" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const PeroxisomeGlyoxysomeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="কোষগহ্বর পারঅক্সিসোম ও গ্লাইঅক্সিসোম">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">কোষগহ্বর, পারঅক্সিসোম, গ্লাইঅক্সিসোম ও সাইটোস্কেলেটন</text>
    <rect x="18" y="38" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="38" width="166" height="84" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={54} letter="A" label="কোষগহ্বর (টনোপ্লাস্ট)" sublabel="এক-আবরণী · কোষরস ও রসস্ফীতি" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={54} letter="B" label="পারঅক্সিসোম" sublabel="ক্যাটালেজ এনজাইম · H2O2 → H2O + O2" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={154} letter="C" label="গ্লাইঅক্সিসোম" sublabel="তৈলবীজের অঙ্কুরোদগমে লিপিড → শর্করা" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={154} letter="D" label="সাইটোস্কেলেটন" sublabel="মাইক্রোটিউবিউল · মাইক্রোফিলামেন্ট" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
