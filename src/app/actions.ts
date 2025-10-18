'use server';

import {
  generatePersonalizedRecommendations,
  type PersonalizedRecommendationsInput,
} from '@/ai/flows/generate-personalized-recommendations';
import type { Recommendation } from '@/lib/types';

// Rule-based fallback engine as specified in the prompt
function getRuleBasedRecommendations(data: PersonalizedRecommendationsInput): Recommendation[] {
    const recs: Recommendation[] = [];
    if (data.screenTimeMinutes > 300) recs.push({title:"Phone-Free Mornings", description:"Avoid your phone for the first 60 minutes after waking up."});
    if ((data.socialMinutes / Math.max(1, data.screenTimeMinutes)) > 0.6) recs.push({title:"Limit Social Apps", description:"Set a 45-minute daily limit on your social media apps."});
    if (data.notificationsCount > 50) recs.push({title:"Turn Off Nonessential Notifications", description:"Allow only your 3 most important apps to send notifications."});
    if (data.sleepHours < 6) recs.push({title:"No Screens Before Bed", description:"Stop using all screens at least 60 minutes before you go to sleep."});
    if (data.focusBlocks < 60) recs.push({title:"Try the Pomodoro Technique", description:"Use 25/5 work/break cycles to increase your daily focus time."});
    return recs.slice(0, 3);
}


export async function getRecommendationsAction(
  input: PersonalizedRecommendationsInput
): Promise<Recommendation[]> {
  try {
    const result = await generatePersonalizedRecommendations(input);
    // Ensure we have at least 3 recommendations, supplementing with rule-based if needed
    if (result.recommendations.length < 3) {
      const fallbackRecs = getRuleBasedRecommendations(input);
      const combined = [...result.recommendations, ...fallbackRecs];
      const uniqueTitles = new Set<string>();
      return combined.filter(rec => {
        if (uniqueTitles.has(rec.title)) {
          return false;
        }
        uniqueTitles.add(rec.title);
        return true;
      }).slice(0, 3);
    }
    return result.recommendations.slice(0, 3);
  } catch (error) {
    console.error('Error generating recommendations, using fallback:', error);
    return getRuleBasedRecommendations(input);
  }
}
