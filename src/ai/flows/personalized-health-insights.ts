'use server';

/**
 * @fileOverview A personalized health insights AI agent.
 *
 * - getPersonalizedHealthInsights - A function that returns personalized health insights based on user data.
 * - PersonalizedHealthInsightsInput - The input type for the getPersonalizedHealthInsights function.
 * - PersonalizedHealthInsightsOutput - The return type for the getPersonalizedHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedHealthInsightsInputSchema = z.object({
  gender: z.enum(['male', 'female']).describe('The gender of the user.'),
  heightCm: z.number().describe('The height of the user in centimeters.'),
  weightKg: z.number().describe('The weight of the user in kilograms.'),
  age: z.number().describe('The age of the user.'),
  demographic: z.string().describe('The demographic information of the user.'),
  existingHealthIssues: z.string().optional().describe('Any existing health issues of the user.'),
});
export type PersonalizedHealthInsightsInput = z.infer<typeof PersonalizedHealthInsightsInputSchema>;

const PersonalizedHealthInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized health insights for the user.'),
});
export type PersonalizedHealthInsightsOutput = z.infer<typeof PersonalizedHealthInsightsOutputSchema>;

export async function getPersonalizedHealthInsights(input: PersonalizedHealthInsightsInput): Promise<PersonalizedHealthInsightsOutput> {
  return personalizedHealthInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedHealthInsightsPrompt',
  input: {schema: PersonalizedHealthInsightsInputSchema},
  output: {schema: PersonalizedHealthInsightsOutputSchema},
  prompt: `You are a health expert providing personalized health insights to users based on their provided data.

  Based on the following information, provide insights into potential health issues, preventative measures, and general advice. Be specific to the user's attributes.

  Gender: {{{gender}}}
  Height: {{{heightCm}}} cm
  Weight: {{{weightKg}}} kg
  Age: {{{age}}}
  Demographic: {{{demographic}}}
  Existing Health Issues: {{{existingHealthIssues}}}

  Format your response as a paragraph.
  `,
});

const personalizedHealthInsightsFlow = ai.defineFlow(
  {
    name: 'personalizedHealthInsightsFlow',
    inputSchema: PersonalizedHealthInsightsInputSchema,
    outputSchema: PersonalizedHealthInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
