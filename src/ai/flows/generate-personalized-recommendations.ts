'use server';
/**
 * @fileOverview A Genkit flow that generates personalized recommendations based on the user's Peace Score.
 *
 * - generatePersonalizedRecommendations - A function that generates personalized recommendations.
 * - PersonalizedRecommendationsInput - The input type for the generatePersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the generatePersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  screenTimeMinutes: z.number().describe('Total daily smartphone screen time in minutes.'),
  socialMinutes: z.number().describe('Time spent on social media apps in minutes.'),
  notificationsCount: z.number().describe('Number of notifications received per day.'),
  pickups: z.number().describe('Number of times the device is picked up per day.'),
  sleepHours: z.number().describe('Number of hours of sleep last night.'),
  focusBlocks: z.number().describe('Total minutes of uninterrupted focus per day.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      title: z.string().describe('The title of the recommendation.'),
      description: z.string().describe('A short explanation of the recommendation.'),
      action: z.string().optional().describe('An optional quick action associated with the recommendation.'),
    })
  ).describe('An array of personalized recommendations.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function generatePersonalizedRecommendations(
  input: PersonalizedRecommendationsInput
): Promise<PersonalizedRecommendationsOutput> {
  return generatePersonalizedRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `Based on the following digital habits data, provide 3 personalized recommendations to reduce digital overload:

Screen Time: {{screenTimeMinutes}} minutes
Social Media Time: {{socialMinutes}} minutes
Notifications: {{notificationsCount}} per day
Pickups: {{pickups}} per day
Sleep: {{sleepHours}} hours
Focus Blocks: {{focusBlocks}} minutes

Each recommendation should include a title, a short explanation, and an optional quick action.
`,
});

const generatePersonalizedRecommendationsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
