'use server';

/**
 * @fileOverview This file defines a Genkit flow for categorizing complaints using AI.
 *
 * - categorizeComplaint - A function that takes a complaint description and suggests relevant categories.
 * - CategorizeComplaintInput - The input type for the categorizeComplaint function.
 * - CategorizeComplaintOutput - The return type for the categorizeComplaint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CategorizeComplaintInputSchema = z.object({
  description: z
    .string()
    .describe('The description of the complaint submitted by the resident.'),
});
export type CategorizeComplaintInput = z.infer<typeof CategorizeComplaintInputSchema>;

const CategorizeComplaintOutputSchema = z.object({
  categories:
    z.array(z.string()).describe('An array of suggested categories for the complaint.'),
});
export type CategorizeComplaintOutput = z.infer<typeof CategorizeComplaintOutputSchema>;

export async function categorizeComplaint(input: CategorizeComplaintInput): Promise<CategorizeComplaintOutput> {
  return categorizeComplaintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'categorizeComplaintPrompt',
  input: {schema: CategorizeComplaintInputSchema},
  output: {schema: CategorizeComplaintOutputSchema},
  prompt: `You are an AI assistant helping to categorize resident complaints for a housing society.

  Based on the complaint description provided, suggest relevant categories from the list below. Return your response as a JSON array of strings.

  Available Categories: ["Water", "Electricity", "Maintenance", "Security", "Parking", "Garbage", "Pest Control", "Other"]

  Complaint Description: {{{description}}}
  `,
});

const categorizeComplaintFlow = ai.defineFlow(
  {
    name: 'categorizeComplaintFlow',
    inputSchema: CategorizeComplaintInputSchema,
    outputSchema: CategorizeComplaintOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
