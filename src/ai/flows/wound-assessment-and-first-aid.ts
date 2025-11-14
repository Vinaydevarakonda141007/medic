'use server';
/**
 * @fileOverview Provides first aid advice based on an uploaded image of a wound.
 *
 * - assessWoundAndProvideFirstAid - A function that assesses a wound from an image and provides first aid advice.
 * - WoundAssessmentInput - The input type for the assessWoundAndProvideFirstAid function.
 * - WoundAssessmentOutput - The return type for the assessWoundAndProvideFirstAid function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WoundAssessmentInputSchema = z.object({
  woundPhotoDataUri: z
    .string()
    .describe(
      "A photo of a wound, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type WoundAssessmentInput = z.infer<typeof WoundAssessmentInputSchema>;

const WoundAssessmentOutputSchema = z.object({
  firstAidAdvice: z.string().describe('Preliminary first aid advice for the wound.'),
});
export type WoundAssessmentOutput = z.infer<typeof WoundAssessmentOutputSchema>;

export async function assessWoundAndProvideFirstAid(
  input: WoundAssessmentInput
): Promise<WoundAssessmentOutput> {
  return assessWoundAndProvideFirstAidFlow(input);
}

const prompt = ai.definePrompt({
  name: 'woundAssessmentPrompt',
  input: {schema: WoundAssessmentInputSchema},
  output: {schema: WoundAssessmentOutputSchema},
  prompt: `You are a trained medical professional providing preliminary first aid advice based on an image of a wound.

  Based on the image, provide first aid advice. Keep the advice concise and easy to follow.

  Wound Photo: {{media url=woundPhotoDataUri}}
  `,
});

const assessWoundAndProvideFirstAidFlow = ai.defineFlow(
  {
    name: 'assessWoundAndProvideFirstAidFlow',
    inputSchema: WoundAssessmentInputSchema,
    outputSchema: WoundAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
