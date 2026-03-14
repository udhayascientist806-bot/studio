'use server';
/**
 * @fileOverview A Genkit flow to extract skills and experiences from a student's resume text.
 *
 * - extractResumeSkills - A function that handles the extraction process.
 * - ExtractResumeSkillsInput - The input type for the extractResumeSkills function.
 * - ExtractResumeSkillsOutput - The return type for the extractResumeSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractResumeSkillsInputSchema = z.object({
  resumeText: z
    .string()
    .describe("The full text content of the student's resume. This text should be pre-extracted from the resume file (e.g., PDF, DOCX)."),
});
export type ExtractResumeSkillsInput = z.infer<typeof ExtractResumeSkillsInputSchema>;

const ExtractResumeSkillsOutputSchema = z.object({
  skills: z
    .array(z.string())
    .describe('A comprehensive list of technical and soft skills extracted from the resume.'),
  experiences: z
    .array(z.string())
    .describe('A concise list of professional experiences, roles, and achievements extracted from the resume.'),
});
export type ExtractResumeSkillsOutput = z.infer<typeof ExtractResumeSkillsOutputSchema>;

export async function extractResumeSkills(input: ExtractResumeSkillsInput): Promise<ExtractResumeSkillsOutput> {
  const {output} = await prompt(input);
  if (!output) throw new Error('Failed to extract skills from resume.');
  return output;
}

const prompt = ai.definePrompt({
  name: 'extractResumeSkillsPrompt',
  model: 'googleai/gemini-1.5-flash',
  input: {schema: ExtractResumeSkillsInputSchema},
  output: {schema: ExtractResumeSkillsOutputSchema},
  prompt: `You are an expert resume parser.

Your task is to carefully analyze the provided resume text and extract all relevant skills and professional experiences.

For skills, provide a comprehensive list of both technical and soft skills.

For experiences, summarize each significant professional experience, role, or achievement concisely.

Resume Text:
---
{{{resumeText}}}
---
`,
});

export const extractResumeSkillsFlow = ai.defineFlow(
  {
    name: 'extractResumeSkillsFlow',
    inputSchema: ExtractResumeSkillsInputSchema,
    outputSchema: ExtractResumeSkillsOutputSchema,
  },
  async input => {
    return extractResumeSkills(input);
  }
);
