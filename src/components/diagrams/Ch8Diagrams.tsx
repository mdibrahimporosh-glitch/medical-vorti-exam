import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const HydraNematocystsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="হাইড্রার ৪ প্রকার নেমাটোসিস্ট ও চলন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">হাইড্রা: ৪ প্রকার নেমাটোসিস্ট, ইন্টারস্টিশিয়াল ও চলন</text>
    <rect x="18" y="38" width="166" height="84" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="196" y="38" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={56} letter="A" label="স্টিনোটিল (পেনিট্র্যান্ট)" sublabel="বৃহত্তম · হিপনোটক্সিন (প্রোটিন+ফেনল)" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={56} letter="B" label="ভলভেন্ট ও গ্লুটিন্যান্ট" sublabel="ভলভেন্ট পেঁচায় · গ্লুটিন্যান্ট আঠালো" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={156} letter="C" label="ইন্টারস্টিশিয়াল কোষ" sublabel="টটিপোটেন্ট · ৪৫ দিন পরপর প্রতিস্থাপন" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={156} letter="D" label="লুপিং বনাম সমারসল্টিং" sublabel="লম্বা দূরত্ব = লুপিং · দ্রুত = সমারসল্টিং" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HydraSymbiosisSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="হাইড্রার মিথোজীবিতা ও জনন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">মিথোজীবিতা (Chlorohydra + Zoochlorella) ও জনন</text>
    <circle cx="106" cy="86" r="42" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <circle cx="274" cy="86" r="42" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.8" />
    <line x1="150" y1="74" x2="230" y2="74" stroke="#059669" strokeWidth="2.2" />
    <line x1="230" y1="98" x2="150" y2="98" stroke="#0284c7" strokeWidth="2.2" />
    <SvgCallout x={106} y={86} tx={106} ty={60} letter="A" label="শৈবাল (Zoochlorella)" sublabel="পায়: আশ্রয়, CO2 ও N-বর্জ্য" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={86} tx={274} ty={60} letter="B" label="সবুজ হাইড্রা" sublabel="পায়: O2, শর্করা ও বর্জ্য নিষ্কাশন" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={190} tx={101} ty={156} letter="C" label="অযৌন জনন" sublabel="মুকুলোদগম (গ্রীষ্মে) ও দ্বিবিভাজন" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={190} tx={279} ty={156} letter="D" label="যৌন জনন (পরনিষেক)" sublabel="প্রোটান্ড্রাস · স্বনিষেক ঘটে না" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const OmmatidiumEyeSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="ঘাসফড়িং ওমাটিডিয়াম">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">ঘাসফড়িং-এর ওমাটিডিয়াম (অ্যাপোজিশন ও সুপারপজিশন)</text>
    <ellipse cx="190" cy="48" rx="34" ry="12" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.8" />
    <polygon points="164,58 216,58 198,104 182,104" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
    <rect x="182" y="104" width="16" height="90" fill="#ecfdf5" stroke="#059669" strokeWidth="1.8" />
    <line x1="160" y1="194" x2="220" y2="194" stroke="#57534e" strokeWidth="2.2" />
    <line x1="190" y1="194" x2="190" y2="226" stroke="#7c3aed" strokeWidth="2.2" />
    <SvgCallout x={78} y={54} tx={160} ty={48} letter="A" label="কর্নিয়া লেন্স" sublabel="ষড়ভুজাকার স্বচ্ছ আবরণ (~২০০০)" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={82} tx={206} ty={82} letter="B" label="ক্রিস্টালাইন কোণ" sublabel="আইরিশ পিগমেন্ট (আলো নিয়ন্ত্রণ)" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={148} tx={182} ty={148} letter="C" label="র‍্যাবডোম ও রেটিনুলা" sublabel="আলো গ্রহণ · অ্যাপোজিশন/সুপারপজিশন" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={302} y={208} tx={196} ty={208} letter="D" label="ভিত্তিঝিল্লি ও স্নায়ুতন্তু" sublabel="মস্তিষ্কে দর্শন অনুভূতি প্রেরণ" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const GrasshopperCirculationExcretionSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="ঘাসফড়িং রক্তসংবহন রেচন ও রূপান্তর">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">ঘাসফড়িং: হিমোসিল, ম্যালপিজিয়ান নালিকা ও রূপান্তর</text>
    <rect x="18" y="38" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="38" width="166" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={56} letter="A" label="মুক্ত রক্তসংবহন" sublabel="৭ প্রকোষ্ঠ হৃৎপিণ্ড · অস্টিয়া · অ্যালারি" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={56} letter="B" label="ম্যালপিজিয়ান নালিকা" sublabel="প্রধান রেচন অঙ্গ · ইউরিক অ্যাসিড" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={156} letter="C" label="অসম্পূর্ণ রূপান্তর" sublabel="ডিম → নিম্ফ (৫ মোচন) → ইমাগো" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={156} letter="D" label="একডাইসন ও জুভেনাইল" sublabel="খোলস মোচন ও নিম্ফ দশা নিয়ন্ত্রণ" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const RohuVenousHeartSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="রুই মাছের ভেনাস হার্ট">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">রুই মাছের ২-প্রকোষ্ঠ ভেনাস হার্ট ও ৪ জোড়া ফুলকা</text>
    <ellipse cx="292" cy="96" rx="34" ry="20" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="1.6" />
    <ellipse cx="222" cy="86" rx="32" ry="22" fill="#bfdbfe" stroke="#1d4ed8" strokeWidth="1.8" />
    <ellipse cx="216" cy="144" rx="34" ry="26" fill="#fecaca" stroke="#dc2626" strokeWidth="2.2" />
    <ellipse cx="136" cy="126" rx="28" ry="18" fill="#e2e8f0" stroke="#475569" strokeWidth="1.8" />
    <path d="M 108 126 L 60 126 M 80 100 L 54 148 M 92 100 L 68 148" stroke="#dc2626" strokeWidth="2" />
    <SvgCallout x={288} y={50} tx={246} ty={78} letter="A" label="সাইনাস ভেনোসাস ও অ্যাট্রিয়াম" sublabel="সারা দেহ থেকে CO2 রক্ত গ্রহণ" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={278} y={204} tx={228} ty={164} letter="B" label="ভেন্ট্রিকল (পুরু প্রাচীর)" sublabel="২ প্রকোষ্ঠ ভেনাস হার্ট · শুধু CO2" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={118} y={52} tx={136} ty={108} letter="C" label="বাল্বাস আর্টারিওসাস" sublabel="স্থিতিস্থাপক · প্রকৃত প্রকোষ্ঠ নয়" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={98} y={204} tx={74} ty={146} letter="D" label="৪ জোড়া ফুলকা" sublabel="কাউন্টার-কারেন্ট প্রবাহে O2 গ্রহণ" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const RohuVesselsHaldaSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="রুই মাছের সংবহন ও হালদা নদী প্রজনন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">রুই মাছের পোর্টাল তন্ত্র ও হালদা নদী প্রজনন</text>
    <rect x="18" y="38" width="166" height="84" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="38" width="166" height="84" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="84" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="84" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={101} y={80} tx={101} ty={56} letter="A" label="উভয় পোর্টাল তন্ত্র" sublabel="হেপাটিক + রেনাল পোর্টাল উপস্থিত" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={80} tx={279} ty={56} letter="B" label="ব্রাঙ্কিয়াল ধমনী" sublabel="৪ জোড়া অন্তর্বাহী · ৪ জোড়া বহির্বাহী" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={180} tx={101} ty={156} letter="C" label="হালদা নদী (প্রজনন)" sublabel="জুন–জুলাই (বর্ষা) · 24°–28°C" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={180} tx={279} ty={156} letter="D" label="বহিঃনিষেক ও লার্ভা" sublabel="১৫–১৮ ঘণ্টায় ডিম ফোটে" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
