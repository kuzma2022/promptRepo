import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const optimizePrompt = async (rawPrompt: string): Promise<string> => {
  if (!rawPrompt.trim()) return "";

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert Prompt Engineer. Please refine and optimize the following prompt to be clearer, more structured, and effective for an LLM. Keep the intent identical but improve the phrasing. Return ONLY the optimized prompt text, no explanations.
      
      Raw Prompt: "${rawPrompt}"`,
    });

    return response.text?.trim() || rawPrompt;
  } catch (error) {
    console.error("Error optimizing prompt:", error);
    return rawPrompt;
  }
};

export const generateExampleOutput = async (promptContent: string): Promise<string> => {
   if (!promptContent.trim()) return "";

   try {
     const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Act as the AI receiving the following prompt. Generate a short, concise example output (max 100 words) demonstrating what this prompt would produce.
        
        Prompt: "${promptContent}"`
     });
     return response.text?.trim() || "无法生成示例。";
   } catch (error) {
     console.error("Error generating example:", error);
     return "生成示例时出错。";
   }
}