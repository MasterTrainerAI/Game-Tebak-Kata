
import { GoogleGenAI, Type } from "@google/genai";
import { GameTurn, GameHistoryEntry } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const gameTurnSchema = {
  type: Type.OBJECT,
  properties: {
    narrative: {
      type: Type.STRING,
      description: "A short, engaging paragraph (2-3 sentences) continuing the story based on the user's choice. The story should be adventurous and themed around Indonesia.",
    },
    question: {
      type: Type.STRING,
      description: "A multiple-choice question about the meaning of an Indonesian word found in the narrative.",
    },
    options: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "An array of 4 possible English answers for the question. One must be correct.",
    },
    correctAnswer: {
      type: Type.STRING,
      description: "The correct English answer from the provided options.",
    },
    isGameOver: {
      type: Type.BOOLEAN,
      description: "A boolean flag. Set to true only if the story has reached a conclusive and satisfying end.",
    },
  },
  required: ["narrative", "question", "options", "correctAnswer", "isGameOver"],
};

const getSystemInstruction = (topic: string) => `You are a creative and friendly game master for a text adventure designed to help people learn Indonesian vocabulary.
The game's theme is: "${topic}".
Your tasks are:
1.  Continue the story based on the user's previous choices (or start a new one).
2.  Weave an Indonesian word naturally into the narrative.
3.  Create a multiple-choice question asking for the English meaning of that Indonesian word.
4.  Provide four plausible options.
5.  Indicate the correct answer.
6.  Determine if the story has reached a natural conclusion.
7.  ALWAYS respond in the required JSON format.
The story should be fun, adventurous, and suitable for learners.`;

export const generateGameTurn = async (topic: string, history: GameHistoryEntry[], playerChoice?: string): Promise<GameTurn> => {
  try {
    const chatHistory = [...history];
    if (playerChoice) {
      chatHistory.push({ role: 'user', parts: [{ text: `I choose: "${playerChoice}"` }] });
    } else {
       chatHistory.push({ role: 'user', parts: [{ text: `Let's start the adventure about "${topic}"!` }] });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction: getSystemInstruction(topic),
        responseMimeType: "application/json",
        responseSchema: gameTurnSchema,
        temperature: 0.8,
      },
    });

    const jsonText = response.text.trim();
    const gameData = JSON.parse(jsonText) as GameTurn;

    return gameData;
  } catch (error) {
    console.error("Error generating game turn:", error);
    throw new Error("Failed to generate the next part of the story. Please try again.");
  }
};
