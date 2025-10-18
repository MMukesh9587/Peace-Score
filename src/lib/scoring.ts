import type { PeaceScoreInput, PeaceScoreResult, SubScores } from './types';

function clamp(v: number, a: number, b: number): number {
  return Math.max(a, Math.min(b, v));
}

export function calculatePeaceScore(data: PeaceScoreInput): PeaceScoreResult {
  const { screenTimeMinutes, socialMinutes, notificationsCount, pickups, sleepHours, focusBlocks } = data;

  // Normalize each metric to 0–100 (higher = better mostly, but some inverse)
  const subScores: SubScores = {
    screenTime: clamp(100 - (screenTimeMinutes / 840) * 100, 0, 100),
    socialTime: clamp(100 - (socialMinutes / Math.max(1, screenTimeMinutes)) * 120, 0, 100),
    notifications: clamp(100 - notificationsCount * 0.5, 0, 100),
    pickups: clamp(100 - pickups * 0.6, 0, 100),
    sleep: clamp((sleepHours / 8) * 100, 0, 100),
    focus: clamp((focusBlocks / 120) * 100, 0, 100),
  };

  // Weights (tunable)
  const weights = {
    screenTime: 0.20,
    socialTime: 0.18,
    notifications: 0.12,
    pickups: 0.10,
    sleep: 0.25,
    focus: 0.15,
  };

  // Peace Score (0–100)
  const score = Math.round(
    subScores.screenTime * weights.screenTime +
    subScores.socialTime * weights.socialTime +
    subScores.notifications * weights.notifications +
    subScores.pickups * weights.pickups +
    subScores.sleep * weights.sleep +
    subScores.focus * weights.focus
  );

  let category: PeaceScoreResult['category'];
  let emoji: PeaceScoreResult['emoji'];

  // Category
  if (score <= 24) {
    category = 'Overloaded';
    emoji = '😵';
  } else if (score <= 49) {
    category = 'High stress';
    emoji = '😬';
  } else if (score <= 74) {
    category = 'Moderate';
    emoji = '🙂';
  } else {
    category = 'Calm & Balanced';
    emoji = '😌';
  }

  return { score, category, emoji, subScores };
}