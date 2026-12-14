import React from 'react';
import { SvgCallout, type SvgDiagramProps } from './SvgLabel';

export const CoelomTypesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="সিলোমের ৩ ধরন: অ্যাসিলোমেট, সিউডোসিলোমেট ও ইউসিলোমেট">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">সিলোম: অ্যাসিলোমেট · সিউডোসিলোমেট · ইউসিলোমেট</text>
    {/* Acoelomate */}
    <circle cx="72" cy="112" r="44" fill="#fca5a5" stroke="#dc2626" strokeWidth="2.5" />
    <circle cx="72" cy="112" r="16" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
    {/* Pseudocoelomate */}
    <circle cx="190" cy="112" r="44" fill="#fed7aa" stroke="#d97706" strokeWidth="2.5" />
    <circle cx="190" cy="112" r="32" fill="#faf8f2" stroke="#d97706" strokeWidth="1.2" strokeDasharray="3 2" />
    <circle cx="190" cy="112" r="15" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
    {/* Eucoelomate */}
    <circle cx="308" cy="112" r="44" fill="#bbf7d0" stroke="#059669" strokeWidth="2.5" />
    <circle cx="308" cy="112" r="32" fill="#faf8f2" stroke="#059669" strokeWidth="2" />
    <circle cx="308" cy="112" r="18" fill="#bbf7d0" stroke="#059669" strokeWidth="1.8" />
    <circle cx="308" cy="112" r="12" fill="#fef3c7" stroke="#b45309" strokeWidth="1.5" />
    <SvgCallout x={72} y={196} tx={72} ty={156} letter="A" label="অ্যাসিলোমেট" sublabel="সিলোমহীন · Platyhelminthes" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={190} y={196} tx={190} ty={156} letter="B" label="সিউডোসিলোমেট" sublabel="অপ্রকৃত · Nematoda ও Rotifera" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={308} y={196} tx={308} ty={156} letter="C" label="ইউসিলোমেট" sublabel="প্রকৃত পেরিটোনিয়াম · Mollusca–Chordata" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const InvertebratePhylaSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="নন-কর্ডাটার ৮টি প্রধান পর্বের বৈশিষ্ট্য">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">নন-কর্ডাটার ৮ পর্ব: অনন্য বৈশিষ্ট্য ও রেচন অঙ্গ</text>
    <rect x="18" y="34" width="166" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="34" width="166" height="88" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="88" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <SvgCallout x={101} y={78} tx={101} ty={52} letter="A" label="Porifera ও Cnidaria" sublabel="নালিতন্ত্র/কোয়ানোসাইট · নিডোসাইট/প্ল্যানুলা" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={78} tx={279} ty={52} letter="B" label="Platy ও Nematoda" sublabel="শিখাকোষ (অ্যাসিলোম) · সিউডোসিলোম" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={182} tx={101} ty={154} letter="C" label="Mollusca ও Annelida" sublabel="ম্যান্টল/র‍্যাডুলা · মেটামেরিজম/নেফ্রিডিয়া" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={182} tx={279} ty={154} letter="D" label="Arthropoda ও Echino" sublabel="বৃহত্তম/কাইটিন · পানি সংবহন/টিউব ফিট" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ChordataSubphylaSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="কর্ডাটার ৩ মৌলিক বৈশিষ্ট্য ও ৩ উপপর্ব">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">কর্ডাটা: ৩ মৌলিক বৈশিষ্ট্য ও ৩ উপপর্ব</text>
    {/* Stylized chordate body plan */}
    <ellipse cx="190" cy="72" rx="135" ry="26" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.6" />
    <line x1="76" y1="62" x2="302" y2="62" stroke="#7c3aed" strokeWidth="3.2" />
    <line x1="76" y1="74" x2="302" y2="74" stroke="#dc2626" strokeWidth="4" />
    {[118, 128, 138, 148].map((x) => (
      <line key={x} x1={x} y1="80" x2={x} y2="92" stroke="#059669" strokeWidth="2.4" />
    ))}
    <SvgCallout x={101} y={142} tx={138} ty={74} letter="A" label="৩ মৌলিক বৈশিষ্ট্য" sublabel="নটোকর্ড · পৃষ্ঠীয় ফাঁপা স্নায়ু · ফুলকারন্ধ্র" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={142} tx={260} ty={74} letter="B" label="Urochordata (টিউনিকাটা)" sublabel="শুধু লার্ভার লেজে নটোকর্ড · Ascidia" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={208} tx={110} ty={170} letter="C" label="Cephalochordata" sublabel="আজীবন সারা দেহে · Branchiostoma" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={208} tx={270} ty={170} letter="D" label="Vertebrata (Craniata)" sublabel="নটোকর্ড → মেরুদণ্ড · এন্ডোস্টাইল → থাইরয়েড" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ChordataClassesSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="ভার্টেব্রাটার প্রধান শ্রেণিসমূহ">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">ভার্টেব্রাটার প্রধান শ্রেণি: হৃৎপিণ্ড ও বিশেষ বৈশিষ্ট্য</text>
    <rect x="18" y="34" width="166" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="196" y="34" width="166" height="88" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="88" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="1.5" />
    <SvgCallout x={101} y={78} tx={101} ty={52} letter="A" label="Chondrichthyes (হাঙর)" sublabel="প্ল্যাকয়েড · হেটারোসার্কাল · ২ প্রকোষ্ঠ" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={78} tx={279} ty={52} letter="B" label="Amphibia ও Reptilia" sublabel="৩ প্রকোষ্ঠ (নগ্ন ত্বক) · ৩.৫ (কুমিরে পূর্ণ ৪)" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={182} tx={101} ty={154} letter="C" label="Aves (পাখি · ৪ প্রকোষ্ঠ)" sublabel="উষ্ণরক্ত · পালক · বায়ুপূর্ণ ফাঁপা অস্থি" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={182} tx={279} ty={154} letter="D" label="Mammalia (৪ প্রকোষ্ঠ)" sublabel="লোম · ডায়াফ্রাম · নিউক্লিয়াসহীন RBC" color="#dc2626" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const MinorPhylaBiodiversitySvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="জীববৈচিত্র্য ও প্রবাল প্রাচীর">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">জীববৈচিত্র্যের ৩ স্তর, মাইনর ফাইলা ও প্রবাল প্রাচীর</text>
    <circle cx="105" cy="84" r="34" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <circle cx="275" cy="84" r="34" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <circle cx="105" cy="180" r="34" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <circle cx="275" cy="180" r="34" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={105} y={84} tx={105} ty={60} letter="A" label="প্রবাল প্রাচীর" sublabel="সমুদ্রের রেইন ফরেস্ট (Cnidaria)" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={275} y={84} tx={275} ty={60} letter="B" label="৩ স্তরের বৈচিত্র্য" sublabel="জিনগত · প্রজাতিগত · বাস্তুতান্ত্রিক" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={105} y={180} tx={105} ty={156} letter="C" label="মাইনর ফাইলা (২৪টি)" sublabel="Rotifera · Ctenophora · Hemichordata" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={275} y={180} tx={275} ty={156} letter="D" label="অ্যাম্বুল্যাক্রাল খাঁজ" sublabel="Echinodermata-র মৌখিক তলে" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);

export const ScientificNamesMatchSvg: React.FC<SvgDiagramProps> = ({ hideLabels, quizPartLetter }) => (
  <svg viewBox="0 0 380 245" className="w-full h-auto" role="img" aria-label="মেডিকেল কমন প্রাণীদের বৈজ্ঞানিক নাম">
    <rect width="380" height="245" rx="12" fill="#faf8f2" />
    <text x="190" y="18" textAnchor="middle" fill="#1c1917" fontSize="11.5" fontWeight="700">মেডিকেল কমন বৈজ্ঞানিক নাম ও টটোনিম</text>
    <rect x="18" y="34" width="166" height="88" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="1.5" />
    <rect x="196" y="34" width="166" height="88" rx="10" fill="#eff6ff" stroke="#0284c7" strokeWidth="1.5" />
    <rect x="18" y="138" width="166" height="88" rx="10" fill="#fffbeb" stroke="#d97706" strokeWidth="1.5" />
    <rect x="196" y="138" width="166" height="88" rx="10" fill="#f5f3ff" stroke="#7c3aed" strokeWidth="1.5" />
    <SvgCallout x={101} y={78} tx={101} ty={52} letter="A" label="জাতীয় প্রতীকসমূহ" sublabel="Tenualosa ilisha · Copsychus · Panthera" color="#059669" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={78} tx={279} ty={52} letter="B" label="কৃমি ও অমেরুদণ্ডী" sublabel="Taenia · Ascaris · Metaphire · Pila" color="#0284c7" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={101} y={182} tx={101} ty={154} letter="C" label="কুনোব্যাঙ ও গোখরা" sublabel="Duttaphrynus · Naja naja (টটোনিম)" color="#d97706" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
    <SvgCallout x={279} y={182} tx={279} ty={154} letter="D" label="ICZN নামকরণ নিয়ম" sublabel="লিনিয়াস ১৭৫৮ · Systema Naturae ১০ম" color="#7c3aed" hideLabels={hideLabels} quizPartLetter={quizPartLetter} />
  </svg>
);
