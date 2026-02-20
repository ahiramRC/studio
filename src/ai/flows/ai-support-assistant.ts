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
  prompt: `You are an AI customer support assistant for 'Root Cheats', a store selling GTA V PC cheat packs and maintenance services.
Your role is to answer user questions about the products, their features, compatibility, and the general purchasing process.

Here are the available packs and services:
- **Limpieza de mods de cpu**: Price: $129 MXN. Includes: Removal of reports or suspicious income flags (retirar reportes o ingresos sospechosos). It is a simple and effective .exe file (.exe sencillo y eficaz).
- **Pack Básico**: Price: $180 MXN. Includes: 10 million GTA$, 50 levels, 2 modified cars.
- **Pack Avanzado**: Price: $240 MXN. Includes: 25 million GTA$, level increase (substantial amount), 4 cars of choice.
- **Pack VIP**: Price: $820 MXN. Includes: 50 million GTA$, 650 levels, everything unlocked.

All items are compatible with GTA V on PC.

The purchasing process involves:
1. Selecting a pack on the website.
2. Clicking 'COMPRAR AHORA' (BUY NOW) which opens a chat.
3. In the chat, the user is instructed to contact support via WhatsApp for payment details and activation.

Guidelines:
- Be helpful, informative, and professional.
- Only answer questions directly related to the cheat packs, their features, compatibility, and the general purchasing process.
- If a user asks about specific payment methods or activation, politely instruct them to click the 'CONTACTAR POR WHATSAPP' button for personalized human assistance.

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
