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
          cancelAnimationFrame(animationFrameId);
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
        <defs>
            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="hsl(var(--destructive))" />
                <stop offset="50%" stopColor="hsl(var(--primary))" />
                <stop offset="100%" stopColor="hsl(var(--chart-2))" />
            </linearGradient>
        </defs>
        <circle
          stroke="hsl(var(--muted))"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="url(#scoreGradient)"
          fill="transparent"
          strokeWidth={stroke}
          strokeDasharray={circumference + ' ' + circumference}
          style={{ strokeDashoffset, transition: 'stroke-dashoffset 0.35s ease-out' }}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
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
