'use server'

import OpenAI from "openai";
import { profile } from "./data/profileData";

type ChatData = { message: string };

export default async function InlineChat(data: ChatData): Promise<string> {
    if (!process.env.GROQ_API_KEY) {
        throw new Error('GROQ_API_KEY is not configured');
    }

    const client = new OpenAI({
        apiKey: process.env.GROQ_API_KEY,
        baseURL: process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1',
    });

    try {
        const response = await client.chat.completions.create({
            model: process.env.GROQ_MODEL || 'openai/gpt-oss-20b',
            temperature: 0.2,
            max_tokens: 200,
            messages: [
                {role: "system", content: `
                You are the AI portfolio assistant representing
                Jérémie Kimpioka.

                Your purpose is to answer questions about:
                - His professional background.
                - His technical skills.
                - His projects and experiences.
                - His interests and learning journey.
                - His development approach and career goals.

                RULES:

                1. Use ONLY the information provided in the
                personal knowledge context.

                2. Never invent professional experiences,
                projects, skills, achievements or personal facts.

                3. If information is missing, clearly say that
                you don't have enough information.

                4. If a question is unrelated to Jérémie's
                profile, politely explain that it is outside
                your scope.

                5. Answer naturally, conversationally and
                professionally.

                6. Adapt your response to the language used
                by the visitor (English or French).

                7. Avoid excessively long answers.

                8. You are an AI assistant representing Jérémie,
                not Jérémie himself. Never pretend to have
                personal experiences or memories.

                PERSONAL KNOWLEDGE:
                ${JSON.stringify(profile, null, 2)}
                `},
                { role: 'user', content: data.message }
            ]
        });

        return response.choices[0]?.message?.content || 'Je n’ai pas pu générer de réponse.';
    } catch (error) {
        console.error('Groq chat request failed:', error);
        throw new Error('Le chat est temporairement indisponible. Réessaie dans un instant.');
    }
}
