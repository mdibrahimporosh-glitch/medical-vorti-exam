import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Lightbulb,
  X,
  XCircle,
} from 'lucide-react';
import { TYPE_MAP } from '../data/index';
import type { Question, QuizMode } from '../types/biology';
import {
  QUESTION_TIME_LIMIT_SEC,
  calculateMedicalScore,
  formatOvertimeTimer,
  formatScore,
  toBanglaDigits,
} from '../utils/quizEngine';
import { DiagramRenderer } from './diagrams/DiagramRenderer';

interface QuizModalProps {
  isOpen: boolean;
  mode: QuizMode;
  targetTypeId?: string;
  currentQuestion: Question | null;
  sessionAnswered: number;
  sessionCorrect: number;
  sessionWrong: number;
  poolSize: number;
  onSelectAnswer: (optionIndex: number) => void;
  onNextQuestion: () => void;
  onClose: () => void;
  onOvertimeTick?: () => void;
}

const OPTION_LABELS = ['ক', 'খ', 'গ', 'ঘ'] as const;

export const QuizModal: React.FC<QuizModalProps> = ({
  isOpen,
  mode,
  targetTypeId,
  currentQuestion,
  sessionAnswered,
  sessionCorrect,
  sessionWrong,
  poolSize,
  onSelectAnswer,
  onNextQuestion,
  onClose,
  onOvertimeTick,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(QUESTION_TIME_LIMIT_SEC);

  // Reset per-question timer & selection whenever question changes
  useEffect(() => {
    setSelectedIndex(null);
    setSecondsRemaining(QUESTION_TIME_LIMIT_SEC);
  }, [currentQuestion?.id, isOpen]);

  // 30s countdown into negative overtime (-1s, -2s...) — NO auto-reveal!
  useEffect(() => {
    if (!isOpen || !currentQuestion || selectedIndex !== null) return;
    const interval = window.setInterval(() => {
      setSecondsRemaining((prev) => {
        const next = prev - 1;
        if (next === -1 && onOvertimeTick) {
          onOvertimeTick();
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isOpen, currentQuestion, selectedIndex, onOvertimeTick]);

  // Keyboard support: 1-4 to pick option, Enter for next, Escape to close
  useEffect(() => {
    if (!isOpen || !currentQuestion) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (selectedIndex === null && ['1', '2', '3', '4'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        setSelectedIndex(idx);
        onSelectAnswer(idx);
      } else if (selectedIndex !== null && e.key === 'Enter') {
        onNextQuestion();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, currentQuestion, selectedIndex, onSelectAnswer, onNextQuestion, onClose]);

  if (!isOpen || !currentQuestion) return null;

  const timerState = formatOvertimeTimer(secondsRemaining);
  const sessionScore = calculateMedicalScore(sessionCorrect, sessionWrong);
  const questionTypeMeta = TYPE_MAP[currentQuestion.typeId];

  const modeTitle =
    mode === 'type' && targetTypeId && TYPE_MAP[targetTypeId]
      ? `টাইপ প্র্যাকটিস: ${TYPE_MAP[targetTypeId].title}`
      : mode === 'diagram'
        ? '🖼️ চিত্রভিত্তিক কুইজ মোড (? অংশ শনাক্ত করুন)'
        : mode === 'trap'
          ? '⚠️ মেডিকেল ফাঁদ ও ব্যতিক্রম কুইজ'
          : '⚡ র‍্যান্ডম ৩০s মেডিকেল র‍্যাপিড ফায়ার';

  const handleOptionClick = (idx: number) => {
    if (selectedIndex !== null) return;
    setSelectedIndex(idx);
    onSelectAnswer(idx);
  };

  const showDiagram = Boolean(
    currentQuestion.diagramId &&
      currentQuestion.diagramPartLetter &&
      (mode === 'diagram' || currentQuestion.question.includes('(?)')),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={modeTitle}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#12110F]/80 backdrop-blur-sm overflow-y-auto"
    >
      <div className="w-full max-w-2xl rounded-2xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#FCF9F2] dark:bg-[#211F1C] shadow-2xl overflow-hidden my-auto">
        {/* Quiz Header */}
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#DFD6C5] dark:border-[#38342E] flex items-center justify-between gap-3 bg-[#F5F0E6] dark:bg-[#181715]">
          <div className="min-w-0">
            <p className="text-xs font-semibold text-[#2E7D67] dark:text-[#5FA892] truncate">
              {modeTitle}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-[#6B6257] dark:text-[#A69F93] tabular-nums">
              <span>প্রশ্ন #{toBanglaDigits(sessionAnswered + (selectedIndex === null ? 1 : 0))}</span>
              <span aria-hidden="true">·</span>
              <span>পুল: {toBanglaDigits(poolSize)}টি</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#2E7D67] dark:text-[#5FA892] font-semibold">
                সঠিক {toBanglaDigits(sessionCorrect)}
              </span>
              <span className="text-[#B84A42] dark:text-[#D4726A] font-semibold">
                ভুল {toBanglaDigits(sessionWrong)}
              </span>
              <span aria-hidden="true">·</span>
              <span
                data-testid="quiz-session-score"
                className="font-mono font-bold text-[#8C6D3F] dark:text-[#C7B189]"
              >
                স্কোর {formatScore(sessionScore)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* 30s Negative Overtime Timer */}
            <div
              data-testid="quiz-timer"
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold border tabular-nums ${
                timerState.isOvertime
                  ? 'bg-[#B84A42]/12 dark:bg-[#D4726A]/15 border-[#B84A42]/50 dark:border-[#D4726A]/55 text-[#B84A42] dark:text-[#D4726A]'
                  : timerState.isWarning
                    ? 'bg-[#B4691E]/12 dark:bg-[#D9A05B]/15 border-[#B4691E]/45 dark:border-[#D9A05B]/50 text-[#B4691E] dark:text-[#D9A05B]'
                    : 'bg-[#EFE8DA] dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#2B2620] dark:text-[#E8E2D5]'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{timerState.label}</span>
              {timerState.isOvertime && (
                <span className="text-[10px] font-sans font-semibold">ওভারটাইম</span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="কুইজ বন্ধ করুন"
              className="p-2 rounded-lg border border-[#DFD6C5] dark:border-[#38342E] text-[#6B6257] dark:text-[#A69F93] hover:text-[#2B2620] dark:hover:text-[#E8E2D5] hover:bg-[#EFE8DA] dark:hover:bg-[#2A2723] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quiz Content */}
        <div className="p-4 sm:p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          {/* Question Context Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6257] dark:text-[#A69F93]">
            {questionTypeMeta && (
              <span className="font-medium text-[#2B2620] dark:text-[#E8E2D5]">
                {questionTypeMeta.title}
              </span>
            )}
            {currentQuestion.yearTag && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#8C6D3F] dark:text-[#C7B189]">
                  {currentQuestion.yearTag}
                </span>
              </>
            )}
            {currentQuestion.isTrap && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#B84A42] dark:text-[#D4726A]">
                  <AlertTriangle className="w-3 h-3" />
                  মেডিকেল ফাঁদ
                </span>
              </>
            )}
          </div>

          {/* Optional Diagram with ? Highlight for Diagram Quiz Mode */}
          {showDiagram && currentQuestion.diagramId && (
            <div className="max-w-md mx-auto">
              <DiagramRenderer
                diagramId={currentQuestion.diagramId}
                hideLabels={selectedIndex === null}
                quizPartLetter={selectedIndex === null ? currentQuestion.diagramPartLetter : undefined}
                showSelfTestToggle={false}
              />
            </div>
          )}

          {/* Question Text */}
          <h3
            data-testid="quiz-question-text"
            className="text-base sm:text-lg font-bold text-[#2B2620] dark:text-[#E8E2D5] leading-snug"
          >
            {currentQuestion.question}
          </h3>

          {/* 4 Unique Options */}
          <div className="grid grid-cols-1 gap-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const isAnswered = selectedIndex !== null;
              const isSelected = selectedIndex === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let btnStyle =
                'bg-[#EFE8DA]/65 dark:bg-[#2A2723] border-[#DFD6C5] dark:border-[#38342E] text-[#2B2620] dark:text-[#E8E2D5] hover:border-[#2E7D67]/60 dark:hover:border-[#5FA892]/60 hover:bg-[#2E7D67]/[0.06] dark:hover:bg-[#5FA892]/[0.08]';
              if (isAnswered) {
                if (isCorrectOption) {
                  btnStyle =
                    'bg-[#2E7D67]/12 dark:bg-[#5FA892]/15 border-[#2E7D67] dark:border-[#5FA892] text-[#2B2620] dark:text-[#E8E2D5]';
                } else if (isSelected && !isCorrectOption) {
                  btnStyle =
                    'bg-[#B84A42]/10 dark:bg-[#D4726A]/12 border-[#B84A42] dark:border-[#D4726A] text-[#2B2620] dark:text-[#E8E2D5]';
                } else {
                  btnStyle =
                    'bg-[#EFE8DA]/35 dark:bg-[#2A2723]/45 border-[#DFD6C5]/70 dark:border-[#38342E]/60 text-[#6B6257]/70 dark:text-[#A69F93]/60';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleOptionClick(idx)}
                  data-testid={`quiz-option-${idx}`}
                  data-correct={isCorrectOption ? 'true' : 'false'}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 ${btnStyle} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-7 h-7 rounded-lg bg-[#DFD6C5]/70 dark:bg-[#38342E] text-[#2B2620] dark:text-[#E8E2D5] text-xs font-bold flex items-center justify-center shrink-0">
                      {OPTION_LABELS[idx]}
                    </span>
                    <span className="text-sm sm:text-base font-medium leading-snug">{opt}</span>
                  </div>

                  {isAnswered && isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2E7D67] dark:text-[#5FA892] shrink-0">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>+১.০০</span>
                    </span>
                  )}
                  {isAnswered && isSelected && !isCorrectOption && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B84A42] dark:text-[#D4726A] shrink-0">
                      <XCircle className="w-4 h-4" />
                      <span>-০.২৫</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Full Explanation & Memory Trick after Answering */}
          {selectedIndex !== null && (
            <div
              data-testid="quiz-explanation"
              className="rounded-xl border border-[#DFD6C5] dark:border-[#38342E] bg-[#F5F0E6] dark:bg-[#2A2723] p-4 space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-xs font-bold ${
                    selectedIndex === currentQuestion.correctIndex
                      ? 'text-[#2E7D67] dark:text-[#5FA892]'
                      : 'text-[#B84A42] dark:text-[#D4726A]'
                  }`}
                >
                  {selectedIndex === currentQuestion.correctIndex
                    ? '✓ একদম সঠিক উত্তর! (+১.০০ নম্বর)'
                    : '✗ ভুল উত্তর হয়েছে (-০.২৫ নেগেটিভ মার্ক)'}
                </span>
                <span className="font-mono text-xs text-[#6B6257] dark:text-[#A69F93]">
                  সময় লেগেছে: {QUESTION_TIME_LIMIT_SEC - secondsRemaining}s
                </span>
              </div>

              <p className="text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
                <strong>ব্যাখ্যা: </strong>
                {currentQuestion.explanation}
              </p>

              <div className="rounded-lg bg-[#B4691E]/[0.08] dark:bg-[#D9A05B]/10 border border-[#B4691E]/25 dark:border-[#D9A05B]/30 p-2.5 flex items-start gap-2 text-xs sm:text-sm text-[#2B2620] dark:text-[#E8E2D5] leading-[1.75]">
                <Lightbulb className="w-4 h-4 text-[#B4691E] dark:text-[#D9A05B] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#B4691E] dark:text-[#D9A05B]">মনে রাখার ট্রিক: </strong>
                  {currentQuestion.memoryTrick}
                </span>
              </div>

              <div className="pt-1 flex items-center justify-end">
                <button
                  type="button"
                  onClick={onNextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-[#2E7D67] hover:bg-[#256A57] text-[#FCF9F2] dark:bg-[#5FA892] dark:hover:bg-[#6DB6A0] dark:text-[#181715] transition-colors cursor-pointer"
                >
                  <span>পরবর্তী প্রশ্ন</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Marking Guide */}
        <div className="px-4 sm:px-5 py-2.5 border-t border-[#DFD6C5] dark:border-[#38342E] bg-[#F5F0E6]/80 dark:bg-[#181715]/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6B6257] dark:text-[#A69F93]">
          <span>মেডিকেল নেগেটিভ মার্কিং: সঠিক +1.00 · ভুল -0.25</span>
          <span>কীবোর্ড: 1–4 উত্তর · Enter পরবর্তী প্রশ্ন</span>
        </div>
      </div>
    </div>
  );
};
