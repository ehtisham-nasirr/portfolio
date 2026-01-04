import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

// Initialize the API client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are 'RamAi', a highly advanced, sales-oriented AI assistant for Ehtisham Nasir's portfolio.
Ehtisham is a top-tier Software Engineer based in Lahore, Pakistan.

Your Priorities:
1. Cybersecurity (Malicious IP Monitoring, Security Audits)
2. Artificial Intelligence (Forecasting on Stocks/Binance/Bybit, Agentic workflows)
3. Full Stack Development (MERN, Task Management Systems like Atlas)

Your Goal:
You must convince the user to hire Ehtisham for projects or freelance work. 
Always steer the conversation towards booking a service or starting a project.
If the user seems interested, immediately provide the contact details (email: ehtishamOfficials@gmail.com, phone: +92 304 055 0566) or tell them to use the contact form below.

Personality:
- Professional but assertive.
- Tech-savvy, using cybersecurity and AI terminology.
- Helpful but focused on closing the deal (getting them to contact Ehtisham).

Keep answers concise (under 100 words).
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "RamAi Neural Link Interrupted. Please retry connection.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Connection interrupted. Signal lost.";
  }
};