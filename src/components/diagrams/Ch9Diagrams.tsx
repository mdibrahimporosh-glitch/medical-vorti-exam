import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const HumanSkeleton206Svg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="মানব কঙ্কালতন্ত্রের ২০৬ অস্থি বিভাজন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">মানব কঙ্কাল (২০৬ অস্থি): অক্ষীয় ৮০ + উপাঙ্গীয় ১২৬</text>
    <rect x="18" y="34" width="166" height="90" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="34" width="166" height="90" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="88" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={101} y={78} tx={101} ty={52} letter="A" label="অক্ষীয় কঙ্কাল (৮০)" sublabel="করোটী ২৯ + মেরুদণ্ড ২৬ + বক্ষ ২৫" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={78} tx={279} ty={52} letter="B" label="উপাঙ্গীয় কঙ্কাল (১২৬)" sublabel="বক্ষ ৪ + হাত ৬০ + শ্রোণি ২ + পা ৬০" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={182} tx={101} ty={154} letter="C" label="করোটিকা ৮ · মুখমণ্ডল ১৪" sublabel="একমাত্র সচল = ম্যান্ডিবল · ক্ষুদ্রতম স্টেপিস" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={182} tx={279} ty={154} letter="D" label="হাত ও পা (৩০+৩০)" sublabel="কার্পাল ৮, টার্সাল ৭, প্যাটেলা ১ (সিসাময়েড)" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const VertebralColumnRibsSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="মেরুদণ্ড ও বক্ষপিঞ্জরের ১২ জোড়া পর্শুকা">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">মেরুদণ্ড (৭-১২-৫-৫-৪ → ২৬) ও ১২ জোড়া পর্শুকা</text>
    {/* Spine stack */}
    <rect x="44" y="38" width="26" height="36" rx="5" fill="#bfdbfe" stroke="#0284c7" strokeWidth="1.4" />
    <rect x="44" y="78" width="26" height="58" rx="5" fill="#a7f3d0" stroke="#059669" strokeWidth="1.4" />
    <rect x="44" y="140" width="26" height="42" rx="5" fill="#fde68a" stroke="#d97706" strokeWidth="1.4" />
    <polygon points="44,186 70,186 57,224" fill="#ddd6fe" stroke="#7c3aed" strokeWidth="1.4" />
    <SvgCallout x={212} y={56} tx={70} ty={56} letter="A" label="সারভাইকাল ৭টি" sublabel="অ্যাটলাস (দেহহীন) · অ্যাক্সিস (ওডনটয়েড)" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={212} y={108} tx={70} ty={108} letter="B" label="থোরাসিক ১২ · আসল পর্শুকা ৭" sublabel="১ম–৭ম সরাসরি স্টার্নামে যুক্ত" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={212} y={160} tx={70} ty={160} letter="C" label="লাম্বার ৫ (বৃহত্তম)" sublabel="নকল পর্শুকা ৮ম–১০ম · ম্যামিলারি প্রসেস" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={212} y={208} tx={64} ty={206} letter="D" label="স্যাক্রাম ১ · কক্সিক্স ১" sublabel="ভাসমান পর্শুকা = ১১শ ও ১২শ জোড়া" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const HaversianBoneSystemSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="হ্যাভারসিয়ান তন্ত্রের প্রস্থচ্ছেদ">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">নিরেট অস্থির হ্যাভারসিয়ান তন্ত্র (অস্টিওন)</text>
    <circle cx="190" cy="126" r="76" fill="#fef3c7" stroke="#92400e" strokeWidth="1.8" />
    <circle cx="190" cy="126" r="56" fill="none" stroke="#b45309" strokeWidth="1.2" strokeDasharray="4 3" />
    <circle cx="190" cy="126" r="36" fill="none" stroke="#b45309" strokeWidth="1.2" strokeDasharray="4 3" />
    <circle cx="190" cy="126" r="14" fill="#fecaca" stroke="#dc2626" strokeWidth="1.6" />
    <line x1="204" y1="126" x2="296" y2="126" stroke="#dc2626" strokeWidth="4" />
    <SvgCallout x={190} y={42} tx={190} ty={112} letter="A" label="হ্যাভারসিয়ান নালি" sublabel="কেন্দ্রে রক্তনালি ও স্নায়ু" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={78} y={76} tx={140} ty={98} letter="B" label="সমকেন্দ্রিক ল্যামেলি" sublabel="৬০% অজৈব Ca-ফসফেট · ৪০% জৈব" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={84} y={196} tx={152} ty={154} letter="C" label="ল্যাকুনা ও অস্টিওসাইট" sublabel="ক্যানালিকুলি দিয়ে সংযুক্ত" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={296} y={196} tx={272} ty={126} letter="D" label="ভলকম্যানস নালি" sublabel="দুই হ্যাভারসিয়ান নালির আড়াআড়ি যোগ" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const SarcomereMuscleSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="সারকোমিয়ার ও পেশি সংকোচন">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">পেশির সারকোমিয়ার (Z-রেখা থেকে Z-রেখা)</text>
    {/* Z lines */}
    <line x1="48" y1="54" x2="48" y2="170" stroke="#1d4ed8" strokeWidth="4" />
    <line x1="332" y1="54" x2="332" y2="170" stroke="#1d4ed8" strokeWidth="4" />
    {/* M line */}
    <line x1="190" y1="62" x2="190" y2="162" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="4 3" />
    {/* Thin actin */}
    {[72, 102, 132, 154].map((y) => (
      <g key={y}>
        <line x1="50" y1={y} x2="162" y2={y} stroke="#059669" strokeWidth="2.4" />
        <line x1="218" y1={y} x2="330" y2={y} stroke="#059669" strokeWidth="2.4" />
      </g>
    ))}
    {/* Thick myosin */}
    {[87, 117, 143].map((y) => (
      <line key={y} x1="108" y1={y} x2="272" y2={y} stroke="#dc2626" strokeWidth="5.5" strokeLinecap="round" />
    ))}
    <SvgCallout x={72} y={40} tx={48} ty={56} letter="A" label="Z-রেখা / ডিস্ক" sublabel="দুই Z-রেখার মাঝে ১ সারকোমিয়ার" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={98} y={206} tx={98} ty={154} letter="B" label="পাতলা অ্যাক্টিন (I-ব্যান্ড)" sublabel="সংকোচনে I-ব্যান্ড ছোট হয়" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={270} y={40} tx={245} ty={87} letter="C" label="পুরু মায়োসিন (A-ব্যান্ড)" sublabel="সংকোচনে A-ব্যান্ড অপরিবর্তিত" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={274} y={206} tx={190} ty={158} letter="D" label="M-রেখা ও H-জোন" sublabel="সংকোচনে H-জোন অদৃশ্য/ছোট হয়" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BoneFractureRiceSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="অস্থিভঙ্গ, লিগামেন্ট-টেন্ডন ও RICE চিকিৎসা">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">অস্থিভঙ্গ, লিগামেন্ট-টেন্ডন ও RICE প্রাথমিক চিকিৎসা</text>
    <rect x="18" y="34" width="166" height="86" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="196" y="34" width="166" height="86" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="88" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <SvgCallout x={101} y={76} tx={101} ty={52} letter="A" label="অস্থিভঙ্গ ৩ প্রকার" sublabel="সাধারণ, যৌগিক (চামড়া ভেদ), জটিল" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={76} tx={279} ty={52} letter="B" label="লিগামেন্ট (অস্থি-অস্থি)" sublabel="ছিঁড়লে মচকানো (Sprain) হয়" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={182} tx={101} ty={154} letter="C" label="টেন্ডন (পেশি-অস্থি)" sublabel="অস্থিতিস্থাপক শ্বেত কোলাজেন তন্তু" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={182} tx={279} ty={154} letter="D" label="RICE চিকিৎসা" sublabel="Rest · Ice · Compression · Elevation" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const BodyLeversSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="মানবদেহের ৩ শ্রেণির লিভার তন্ত্র">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">মানবদেহের ৩ শ্রেণির লিভার (মাঝে: F – L – E)</text>
    {/* Three lever bars */}
    <line x1="36" y1="68" x2="344" y2="68" stroke="#0284c7" strokeWidth="3.2" />
    <polygon points="190,68 181,82 199,82" fill="#0284c7" />
    <line x1="36" y1="134" x2="344" y2="134" stroke="#059669" strokeWidth="3.2" />
    <polygon points="50,134 41,148 59,148" fill="#059669" />
    <line x1="36" y1="198" x2="344" y2="198" stroke="#d97706" strokeWidth="3.2" />
    <polygon points="50,198 41,212 59,212" fill="#d97706" />
    <SvgCallout x={190} y={50} tx={190} ty={68} letter="A" label="১ম শ্রেণি (মাঝে F)" sublabel="মাথা ও অ্যাটলাস সন্ধি (মাথা উঁচু-নিচু)" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={116} tx={190} ty={134} letter="B" label="২য় শ্রেণি (মাঝে L)" sublabel="পায়ের আঙুলে ভর দিয়ে গোড়ালি উঁচু" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={180} tx={190} ty={198} letter="C" label="৩য় শ্রেণি (মাঝে E · সর্বাধিক)" sublabel="বাইসেপস দিয়ে হাত ভাঁজ করে ওজন তোলা" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
