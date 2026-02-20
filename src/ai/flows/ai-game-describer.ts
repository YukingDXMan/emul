'use server';
/**
 * @fileOverview A generative AI tool that provides concise descriptions or nostalgic summaries for selected game ROMs.
 *
 * - describeGame - A function that handles the game description generation process.
 * - AIGameDescriberInput - The input type for the describeGame function.
 * - AIGameDescriberOutput - The return type for the describeGame function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIGameDescriberInputSchema = z.object({
  gameTitle: z.string().describe('The title of the game ROM.'),
  platform: z.string().describe('The gaming platform for which the ROM was released (e.g., NES, SNES, PlayStation, PSP).'),
  genre: z.string().optional().describe('The genre of the game (e.g., RPG, Action-Adventure, Platformer).'),
  releaseYear: z.number().optional().describe('The release year of the game.'),
});
export type AIGameDescriberInput = z.infer<typeof AIGameDescriberInputSchema>;

const AIGameDescriberOutputSchema = z.object({
  summary: z.string().describe('A concise and nostalgic summary or description of the game.'),
  keywords: z.array(z.string()).optional().describe('A list of keywords or tags related to the game.'),
});
export type AIGameDescriberOutput = z.infer<typeof AIGameDescriberOutputSchema>;

export async function describeGame(input: AIGameDescriberInput): Promise<AIGameDescriberOutput> {
  return aiGameDescriberFlow(input);
}

const aiGameDescriberPrompt = ai.definePrompt({
  name: 'aiGameDescriberPrompt',
  input: { schema: AIGameDescriberInputSchema },
  output: { schema: AIGameDescriberOutputSchema },
  prompt: `You are an expert retro game enthusiast with a deep knowledge of classic video games across various platforms. Your task is to provide a concise and nostalgic summary for a given game ROM.

Focus on evoking the feeling of playing the game, highlighting its key features, and appealing to a retro gamer's sensibilities. Keep the summary under 100 words.

Game Title: {{{gameTitle}}}
Platform: {{{platform}}}
{{#if genre}}Genre: {{{genre}}}{{/if}}
{{#if releaseYear}}Release Year: {{{releaseYear}}}{{/if}}

Provide the summary in a way that helps a user quickly decide if they want to play it without needing external lookups.`,
});

const aiGameDescriberFlow = ai.defineFlow(
  {
    name: 'aiGameDescriberFlow',
    inputSchema: AIGameDescriberInputSchema,
    outputSchema: AIGameDescriberOutputSchema,
  },
  async (input) => {
    const { output } = await aiGameDescriberPrompt(input);
    return output!;
  }
);
