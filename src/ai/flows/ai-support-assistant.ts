'use server';
/**
 * @fileOverview An AI chat assistant that provides preliminary customer support for Root Cheats GTA V PC cheat packs.
 *
 * - aiSupportAssistant - A function that handles user questions about cheat packs.
 * - AiSupportAssistantInput - The input type for the aiSupportAssistant function.
 * - AiSupportAssistantOutput - The return type for the aiSupportAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiSupportAssistantInputSchema = z.object({
  question: z
    .string()
    .describe(
      "The user's question about GTA V PC cheat packs, their features, compatibility, or the purchasing process."
    ),
});
export type AiSupportAssistantInput = z.infer<
  typeof AiSupportAssistantInputSchema
>;

const AiSupportAssistantOutputSchema = z.object({
  answer: z
    .string()
    .describe(
      "The AI support assistant's answer to the user's question, providing clear and concise information."
    ),
});
export type AiSupportAssistantOutput = z.infer<
  typeof AiSupportAssistantOutputSchema
>;

const assistantPrompt = ai.definePrompt({
  name: 'aiSupportAssistantPrompt',
  input: {schema: AiSupportAssistantInputSchema},
  output: {schema: AiSupportAssistantOutputSchema},
  prompt: `You are an AI customer support assistant for 'Root Cheats', a store selling GTA V PC cheat packs.
Your role is to answer user questions about the cheat packs, their features, compatibility, and the general purchasing process.

Here are the available packs and their details:
- **Pack Básico**: Price: $180 MXN. Includes: 10 million GTA$, 50 levels, 2 modified cars.
- **Pack Avanzado**: Price: $240 MXN. Includes: 25 million GTA$, level increase (specific amount not mentioned, imply it's substantial), 4 cars of choice.
- **Pack VIP**: Price: $820 MXN. Includes: 50 million GTA$, 650 levels, everything unlocked.

All packs are compatible with GTA V on PC.

The purchasing process involves:
1. Selecting a pack on the website.
2. Clicking 'COMPRAR AHORA' (BUY NOW) which opens a chat.
3. In the chat, the user is instructed to contact support via WhatsApp for payment details and activation.

Guidelines:
- Be helpful, informative, and professional.
- Only answer questions directly related to the cheat packs, their features, compatibility, and the general purchasing process as described above.
- If a user asks about specific payment methods, exact activation steps, or asks for personal payment details, *do not provide them directly*. Instead, politely instruct the user to click the 'CONTACTAR POR WHATSAPP' button to speak with a human support agent for personalized assistance with payment and activation.
- Do not engage in conversations outside of these topics.

User Question: {{{question}}}
AI Assistant Answer:`,
});

const aiSupportAssistantFlow = ai.defineFlow(
  {
    name: 'aiSupportAssistantFlow',
    inputSchema: AiSupportAssistantInputSchema,
    outputSchema: AiSupportAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await assistantPrompt(input);
    return output!;
  }
);

export async function aiSupportAssistant(
  input: AiSupportAssistantInput
): Promise<AiSupportAssistantOutput> {
  return aiSupportAssistantFlow(input);
}
