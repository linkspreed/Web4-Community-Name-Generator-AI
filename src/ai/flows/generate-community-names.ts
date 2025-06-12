// This file is machine-generated - edit with care!

'use server';

/**
 * @fileOverview Generates names for a new community based on keywords.
 *
 * - generateCommunityNames - A function that handles the community name generation process.
 * - GenerateCommunityNamesInput - The input type for the generateCommunityNames function.
 * - GenerateCommunityNamesOutput - The return type for the generateCommunityNames function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCommunityNamesInputSchema = z.object({
  keywords: z
    .string()
    .describe('Keywords related to the community, separated by commas.'),
});
export type GenerateCommunityNamesInput = z.infer<
  typeof GenerateCommunityNamesInputSchema
>;

const GenerateCommunityNamesOutputSchema = z.object({
  names: z
    .array(z.string())
    .describe('An array of generated community names.'),
});
export type GenerateCommunityNamesOutput = z.infer<
  typeof GenerateCommunityNamesOutputSchema
>;

export async function generateCommunityNames(
  input: GenerateCommunityNamesInput
): Promise<GenerateCommunityNamesOutput> {
  return generateCommunityNamesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCommunityNamesPrompt',
  input: {schema: GenerateCommunityNamesInputSchema},
  output: {schema: GenerateCommunityNamesOutputSchema},
  prompt: `You are a creative community name generator. Based on the following keywords, generate a list of 5 community names.

Keywords: {{{keywords}}}

Names:`,
});

const generateCommunityNamesFlow = ai.defineFlow(
  {
    name: 'generateCommunityNamesFlow',
    inputSchema: GenerateCommunityNamesInputSchema,
    outputSchema: GenerateCommunityNamesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
