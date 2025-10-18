'use client';

import { cn } from '@/lib/utils';
import { useEffect, useState } from 'react';

type ScoreGaugeProps = {
  score: number;
  className?: string;
};

export function ScoreGauge({ score, className }: ScoreGaugeProps) {
  const [displayScore, setDisplayScore] = useState(0);

  const radius = 90;
  const stroke = 14;
  const normalizedRadius = radius - stroke;
  const circumference = normalizedRadius * 2 * Math.PI;

  // Animate score to final value
  useEffect(() => {
    let animationFrameId: number;
    const animate = () => {
      setDisplayScore(currentScore => {
        if (Math.abs(score - currentScore) < 0.5) {
          return score;
        }
        const newScore = currentScore + (score - currentScore) * 0.1;
        animationFrameId = requestAnimationFrame(animate);
        return newScore;
      });
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [score]);
  
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  const getScoreColor = (s: number) => {
    if (s <= 24) return 'hsl(var(--destructive))';
    if (s <= 49) return 'hsl(var(--chart-5))';
    if (s <= 74) return 'hsl(var(--chart-4))';
    return 'hsl(var(--chart-2))';
  }

  return (
    <div
      className={cn(
        'relative flex items-center justify-center',
        className
      )}
      style={{ width: radius * 2, height: radius * 2 }}
    >
      <svg
        height={radius * 2}
        width={radius * 2}
        className="-rotate-90"
        aria-label={`Score: ${Math.round(score)} out of 100`}
        role="img"
      >
        <circle
          stroke="hsl(var(--muted))"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke={getScoreColor(displayScore)}
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          className="transition-[stroke] duration-500"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className="font-headline text-6xl font-black text-foreground" style={{ fontFeatureSettings: "'tnum'" }}>
          {Math.round(displayScore)}
        </span>
        <span className="text-sm font-medium text-muted-foreground">Peace Score</span>
      </div>
    </div>
  );
}
