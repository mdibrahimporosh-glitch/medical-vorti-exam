import React from 'react';

export interface SvgDiagramProps {
  hideLabels: boolean;
  quizPartLetter?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
}

interface CalloutProps {
  x: number;
  y: number;
  tx?: number;
  ty?: number;
  letter: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  label: string;
  sublabel?: string;
  color: string;
  hideLabels: boolean;
  quizPartLetter?: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  align?: 'left' | 'right' | 'center';
}

export const SvgCallout: React.FC<CalloutProps> = ({
  x,
  y,
  tx,
  ty,
  letter,
  label,
  sublabel,
  color,
  hideLabels,
  quizPartLetter,
  align = 'center',
}) => {
  const isQuizTarget = quizPartLetter === letter;
  const isHidden = hideLabels || Boolean(quizPartLetter);

  const measuredWidth = Math.max(
    96,
    Math.ceil(label.length * 6.8 + 28),
    sublabel ? Math.ceil(sublabel.length * 5.6 + 28) : 0
  );
  const boxWidth = isQuizTarget ? 44 : isHidden ? 32 : Math.min(182, measuredWidth);
  const boxHeight = isQuizTarget ? 28 : isHidden ? 24 : sublabel ? 34 : 24;

  const rawBoxX =
    align === 'left' ? x : align === 'right' ? x - boxWidth : x - boxWidth / 2;
  const boxX = Math.max(4, Math.min(376 - boxWidth, rawBoxX));
  const boxY = Math.max(4, y - boxHeight / 2);

  return (
    <g>
      {tx !== undefined && ty !== undefined && (
        <>
          <line
            x1={tx}
            y1={ty}
            x2={boxX + boxWidth / 2}
            y2={boxY + boxHeight / 2}
            stroke={isQuizTarget ? '#f59e0b' : color}
            strokeWidth={isQuizTarget ? 2.4 : 1.5}
            strokeDasharray={isQuizTarget ? '4 2' : undefined}
            opacity={0.9}
          />
          <circle
            cx={tx}
            cy={ty}
            r={isQuizTarget ? 5 : 3.2}
            fill={isQuizTarget ? '#f59e0b' : color}
          />
        </>
      )}

      {isQuizTarget ? (
        <g>
          <rect
            x={boxX - 3}
            y={boxY - 3}
            width={boxWidth + 6}
            height={boxHeight + 6}
            rx={9}
            fill="#f59e0b"
            opacity={0.25}
          />
          <rect
            x={boxX}
            y={boxY}
            width={boxWidth}
            height={boxHeight}
            rx={7}
            fill="#f59e0b"
            stroke="#fef3c7"
            strokeWidth={1.8}
          />
          <text
            x={boxX + boxWidth / 2}
            y={boxY + boxHeight / 2 + 5}
            textAnchor="middle"
            className="font-mono font-bold"
            fontSize={15}
            fill="#0b1120"
          >
            ?
          </text>
        </g>
      ) : isHidden ? (
        <g>
          <rect
            x={boxX}
            y={boxY}
            width={boxWidth}
            height={boxHeight}
            rx={6}
            fill="#1e293b"
            stroke={color}
            strokeWidth={1.6}
          />
          <text
            x={boxX + boxWidth / 2}
            y={boxY + boxHeight / 2 + 4.5}
            textAnchor="middle"
            className="font-mono font-bold"
            fontSize={12.5}
            fill="#f8fafc"
          >
            {letter}
          </text>
        </g>
      ) : (
        <g>
          <rect
            x={boxX}
            y={boxY}
            width={boxWidth}
            height={boxHeight}
            rx={6}
            fill="#fffdf8"
            stroke={color}
            strokeWidth={1.35}
          />
          <circle cx={boxX + 11} cy={boxY + 12} r={7} fill={color} />
          <text
            x={boxX + 11}
            y={boxY + 15.5}
            textAnchor="middle"
            className="font-mono font-bold"
            fontSize={9}
            fill="#ffffff"
          >
            {letter}
          </text>
          <text
            x={boxX + 23}
            y={sublabel ? boxY + 14.5 : boxY + 15.5}
            textAnchor="start"
            fill="#1c1917"
            fontWeight={700}
            fontSize={10.5}
          >
            {label}
          </text>
          {sublabel && (
            <text
              x={boxX + 23}
              y={boxY + 27.5}
              textAnchor="start"
              fill="#57534e"
              fontSize={8.8}
            >
              {sublabel}
            </text>
          )}
        </g>
      )}
    </g>
  );
};
