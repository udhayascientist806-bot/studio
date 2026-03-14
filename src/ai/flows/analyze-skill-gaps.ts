'use server';
/**
 * @fileOverview This file implements a GenAI-powered skill gap analysis for internships.
 *
 * - analyzeSkillGaps - A function that analyzes the skill gaps between a student and an internship.
 * - AnalyzeSkillGapsInput - The input type for the analyzeSkillGaps function.
 * - AnalyzeSkillGapsOutput - The return type for the analyzeSkillGaps function.
 */

import {ai} from '@/ai/genkit';
import {z, genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const AnalyzeSkillGapsInputSchema = z.object({
  studentSkills: z
    .array(z.string())
    .describe("A list of skills the student currently possesses."),
  requiredSkills: z
    .array(z.string())
    .describe("A list of skills required for the internship."),
  internshipRole: z.string().describe("The role of the internship (e.g., 'Software Engineer Intern')."),
  userApiKey: z.string().optional().describe("An optional user-provided API key to override the default."),
});
export type AnalyzeSkillGapsInput = z.infer<typeof AnalyzeSkillGapsInputSchema>;

const AnalyzeSkillGapsOutputSchema = z.object({
  missingSkills: z
    .array(z.string())
    .describe("Skills required for the internship but not found in the student's current skills."),
  suggestedSkills: z
    .array(z.string())
    .describe(
      "Specific, actionable skills the student should learn to bridge the gap and improve their candidacy for this role."
    ),
  analysisSummary: z
    .string()
    .describe("A brief summary of the skill gap analysis and overall advice."),
});
export type AnalyzeSkillGapsOutput = z.infer<typeof AnalyzeSkillGapsOutputSchema>;

export async function analyzeSkillGaps(input: AnalyzeSkillGapsInput): Promise<AnalyzeSkillGapsOutput> {
  // If a user API key is provided, we create a temporary genkit instance for this request
  if (input.userApiKey) {
    const customAi = genkit({
      plugins: [googleAI({ apiKey: input.userApiKey })],
      model: 'googleai/gemini-1.5-flash',
    });

    const customPrompt = customAi.definePrompt({
      name: 'analyzeSkillGapsPromptCustom',
      input: {schema: AnalyzeSkillGapsInputSchema},
      output: {schema: AnalyzeSkillGapsOutputSchema},
      prompt: `You are an expert career counselor specializing in internship placements and skill development.

Your task is to analyze the skill gap between a student's current abilities and the requirements for a specific internship role. Provide actionable insights to help the student improve their candidacy.

Student's current skills: 
{{#each studentSkills}}
- {{this}}
{{/each}}

Internship Role: {{{internshipRole}}}

Required skills for the internship:
{{#each requiredSkills}}
- {{this}}
{{/each}}

Carefully identify which skills from the 'Required skills' list are NOT present in the 'Student's current skills' list. These are the 'missingSkills'.

Then, based on the 'internshipRole' and the 'missingSkills', suggest specific and relevant skills that the student should learn or develop. These 'suggestedSkills' should be practical and directly address the identified gaps, aiming to make the student a stronger candidate for similar roles.

Finally, provide a concise 'analysisSummary' that briefly explains the key gaps and offers encouragement or general advice for skill development.`,
    });

    const {output} = await customPrompt(input);
    if (!output) throw new Error('AI analysis failed with custom key.');
    return output;
  }

  // Fallback to default flow
  return analyzeSkillGapsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSkillGapsPrompt',
  input: {schema: AnalyzeSkillGapsInputSchema},
  output: {schema: AnalyzeSkillGapsOutputSchema},
  prompt: `You are an expert career counselor specializing in internship placements and skill development.

Your task is to analyze the skill gap between a student's current abilities and the requirements for a specific internship role. Provide actionable insights to help the student improve their candidacy.

Student's current skills: 
{{#each studentSkills}}
- {{this}}
{{/each}}

Internship Role: {{{internshipRole}}}

Required skills for the internship:
{{#each requiredSkills}}
- {{this}}
{{/each}}

Carefully identify which skills from the 'Required skills' list are NOT present in the 'Student's current skills' list. These are the 'missingSkills'.

Then, based on the 'internshipRole' and the 'missingSkills', suggest specific and relevant skills that the student should learn or develop. These 'suggestedSkills' should be practical and directly address the identified gaps, aiming to make the student a stronger candidate for similar roles.

Finally, provide a concise 'analysisSummary' that briefly explains the key gaps and offers encouragement or general advice for skill development.`,
});

const analyzeSkillGapsFlow = ai.defineFlow(
  {
    name: 'analyzeSkillGapsFlow',
    inputSchema: AnalyzeSkillGapsInputSchema,
    outputSchema: AnalyzeSkillGapsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('The AI was unable to generate a structured analysis. Please try again.');
    }
    return output;
  }
);
