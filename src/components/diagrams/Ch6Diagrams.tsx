import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const CarbsClassificationSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="কার্বোহাইড্রেট শ্রেণিবিভাগ ও রিডিউসিং শ্যুগার">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">কার্বোহাইড্রেট: রিডিউসিং বনাম নন-রিডিউসিং ও পলিস্যাকারাইড</text>
    <rect x="20" y="34" width="160" height="82" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="200" y="34" width="160" height="82" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="20" y="136" width="160" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="200" y="136" width="160" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    {/* Hexagon sugar glyphs */}
    <polygon points="95,52 110,60 110,76 95,84 80,76 80,60" fill="#a7f3d0" stroke="#059669" strokeWidth="1.4" />
    <polygon points="260,52 275,60 275,76 260,84 245,76 245,60" fill="#fecaca" stroke="#dc2626" strokeWidth="1.4" />
    <polygon points="300,56 314,66 308,82 292,82 286,66" fill="#fed7aa" stroke="#dc2626" strokeWidth="1.4" />
    <line x1="275" y1="68" x2="286" y2="68" stroke="#dc2626" strokeWidth="2" />
    <SvgCallout x={100} y={96} tx={95} ty={76} letter="A" label="রিডিউসিং শ্যুগার" sublabel="গ্লুকোজ, ফ্রুক্টোজ, মল্টোজ, ল্যাকটোজ" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={96} tx={280} ty={74} letter="B" label="নন-রিডিউসিং (সুক্রোজ)" sublabel="মুক্ত -CHO বা >C=O মূলক নেই" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={182} tx={100} ty={156} letter="C" label="স্টার্চ (α-1,4)" sublabel="আয়োডিনে নীল · গ্লাইকোজেন লালচে-বেগুনি" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={182} tx={280} ty={156} letter="D" label="সেলুলোজ (β-1,4) ও কাইটিন" sublabel="সেলুলোজ সর্বাধিক · কাইটিন N-যুক্ত" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const AminoAcidsProteinsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="অ্যামিনো অ্যাসিড ও প্রোটিন শ্রেণিবিভাগ">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">অ্যামিনো অ্যাসিড (PVT TIM HALL) ও প্রোটিন গঠন</text>
    <circle cx="190" cy="70" r="22" fill="#fef3c7" stroke="#d97706" strokeWidth="1.8" />
    <text x="190" y="74" textAnchor="middle" fill="#92400e" fontSize="12" fontWeight="700">Cα</text>
    <line x1="168" y1="70" x2="128" y2="70" stroke="#0284c7" strokeWidth="2" />
    <line x1="212" y1="70" x2="252" y2="70" stroke="#dc2626" strokeWidth="2" />
    <line x1="190" y1="48" x2="190" y2="30" stroke="#059669" strokeWidth="2" />
    <line x1="190" y1="92" x2="190" y2="112" stroke="#7c3aed" strokeWidth="2" />
    <SvgCallout x={78} y={70} tx={128} ty={70} letter="A" label="-NH2 ও -COOH" sublabel="উভধর্মী জুইটার আয়ন · গ্লাইসিন সরলতম" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={70} tx={252} ty={70} letter="B" label="১০ অত্যাবশ্যকীয়" sublabel="শিশুর অতিরিক্ত: আর্জিনিন ও হিস্টিডিন" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={98} y={178} tx={150} ty={128} letter="C" label="সরল প্রোটিন" sublabel="অ্যালবুমিন, গ্লোবিউলিন, হিস্টোন, কোলাজেন" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={178} tx={230} ty={128} letter="D" label="যুগ্ম ও বিউরেট" sublabel="হিমোগ্লোবিন · বিউরেট → বেগুনি" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const EnzymeKineticsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="এনজাইম সক্রিয়ণ শক্তি ও হলোএনজাইম">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">এনজাইম: সক্রিয়ণ শক্তি হ্রাস ও হলোএনজাইম গঠন</text>
    {/* Activation energy graph */}
    <line x1="36" y1="158" x2="205" y2="158" stroke="#57534e" strokeWidth="1.5" />
    <line x1="36" y1="42" x2="36" y2="158" stroke="#57534e" strokeWidth="1.5" />
    <path d="M 46 125 Q 112 32 190 144" fill="none" stroke="#dc2626" strokeWidth="2.2" strokeDasharray="5 3" />
    <path d="M 46 125 Q 112 78 190 144" fill="none" stroke="#059669" strokeWidth="2.6" />
    {/* Holoenzyme block */}
    <rect x="228" y="46" width="132" height="108" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="276" cy="95" r="24" fill="#fde68a" stroke="#b45309" strokeWidth="1.5" />
    <rect x="294" y="83" width="38" height="24" rx="6" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1.4" />
    <SvgCallout x={102} y={56} tx={112} ty={78} letter="A" label="সক্রিয়ণ শক্তি হ্রাস" sublabel="তাপমাত্রা 35°–40°C সর্বোত্তম" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={294} y={62} tx={276} ty={82} letter="B" label="হলোএনজাইম" sublabel="অ্যাপোএনজাইম + কো-ফ্যাক্টর" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={102} y={204} tx={120} ty={154} letter="C" label="মতবাদ ও ব্যতিক্রম" sublabel="ফিশার (তালা-চাবি) · কোশল্যান্ড · রাইবোজাইম" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={282} y={204} tx={310} ty={107} letter="D" label="প্রস্থেটিক বনাম কো-এনজাইম" sublabel="দৃঢ় (হিম) বনাম আলগা (NAD, FAD)" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const LipidsClassesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="লিপিডের ৩ শ্রেণি">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">লিপিডের ৩ শ্রেণি: সরল, যৌগিক ও উদ্ভূত</text>
    <rect x="20" y="38" width="162" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="198" y="38" width="162" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="20" y="138" width="162" height="86" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="198" y="138" width="162" height="86" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={56} letter="A" label="সরল লিপিড" sublabel="সম্পৃক্ত চর্বি (কঠিন) · অসম্পৃক্ত তেল" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={56} letter="B" label="ফসফোলিপিড (যৌগিক)" sublabel="লেসিথিন ও সেফালিন · কোষঝিল্লি" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={158} letter="C" label="স্টেরয়েড (উদ্ভূত)" sublabel="কোলেস্টেরল: HDL ভালো, LDL ক্ষতিকর" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={158} letter="D" label="মোম ও টারপিনয়েড" sublabel="কিউটিন, সুবেরিন · পানিতে অদ্রবণীয়" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BiomoleculeBondsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="জৈব অণুর বন্ধন ও শনাক্তকরণ পরীক্ষা">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">৪টি জৈব অণুর রাসায়নিক বন্ধন ও কালার টেস্ট</text>
    <rect x="18" y="36" width="166" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="196" y="36" width="166" height="84" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <SvgCallout x={101} y={78} tx={101} ty={52} letter="A" label="গ্লাইকোসাইডিক বন্ধন" sublabel="শর্করা · বেনেডিক্ট → লাল অধঃক্ষেপ" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={78} tx={279} ty={52} letter="B" label="পেপটাইড (-CONH-)" sublabel="প্রোটিন · বিউরেট → বেগুনি বর্ণ" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={154} letter="C" label="এস্টার বন্ধন" sublabel="লিপিড · সুদান-III → লাল বর্ণ" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={154} letter="D" label="ফসফোডাইএস্টার" sublabel="DNA ও RNA নিউক্লিওটাইড শৃঙ্খল" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const SecondaryMetabolitesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="গৌণ রাসায়নিক পদার্থ">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">উদ্ভিদ ও প্রাণীর বিশেষ গৌণ রাসায়নিক পদার্থ</text>
    <circle cx="100" cy="84" r="32" fill="#ecfdf5" stroke="#059669" strokeWidth="1.6" />
    <circle cx="280" cy="84" r="32" fill="#fffbeb" stroke="#d97706" strokeWidth="1.6" />
    <circle cx="100" cy="182" r="32" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.6" />
    <circle cx="280" cy="182" r="32" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.6" />
    <SvgCallout x={100} y={84} tx={100} ty={60} letter="A" label="প্রাকৃতিক রাবার" sublabel="পলিটারপিন (আইসোপ্রিন পলিমার)" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={84} tx={280} ty={60} letter="B" label="ক্যারোটিনয়েড" sublabel="কমলা-হলুদ রঞ্জক · ভিটামিন-A" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={100} y={182} tx={100} ty={158} letter="C" label="অ্যালকালয়েড ও ট্যানিন" sublabel="কুইনাইন, মরফিন, ক্যাফেইন" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={280} y={182} tx={280} ty={158} letter="D" label="লুসিফেরিন" sublabel="লুসিফারেজ → জোনাকির জৈব-আলো" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
