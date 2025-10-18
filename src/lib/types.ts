import { z } from 'zod';
import { formSchema } from '@/components/peace-score/input-form';

export type PeaceScoreInput = z.infer<typeof formSchema>;

export type SubScores = {
  screenTime: number;
  socialTime: number;
  notifications: number;
  pickups: number;
  sleep: number;
  focus: number;
};

export type PeaceScoreResult = {
  score: number;
  category: 'Overloaded' | 'High stress' | 'Moderate' | 'Calm & Balanced';
  emoji: '😵' | '😬' | '🙂' | '😌';
  subScores: SubScores;
};

export type Recommendation = {
  title: string;
  description: string;
  action?: string | null;
};
