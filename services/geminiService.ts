
import { GoogleGenAI } from "@google/genai";
import { CardOptions, Gender, GeneratedCard } from "../types";

// Ensure process is recognized in browser environment to avoid ReferenceError on load
declare var process: any;

export const generateCardImage = async (options: CardOptions): Promise<GeneratedCard> => {
  const apiKey = process?.env?.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }
  
  const ai = new GoogleGenAI({ apiKey });

  const { category, tone, age, showAge, recipientName, customPrompt, customText, fontStyle, gender } = options;

  let ageContext = "";
  if (showAge) {
    ageContext = `Prominently feature the number "${age}" in the design as a central visual element. The typography for the number should match the ${tone} tone and be in a ${fontStyle} style.`;
  } else {
    ageContext = `Do NOT explicitly show the number "${age}" as text. However, use the age of ${age} to determine the appropriate visual complexity and themes.`;
  }

  let nameContext = "";
  if (recipientName && recipientName.trim().length > 0) {
    nameContext = `Personalize the card by including the recipient's name "${recipientName}" in the design exactly as written. DO NOT attempt to correct the spelling of this name.`;
  }

  let genderContext = "";
  if (gender !== Gender.Neutral) {
     genderContext = `Target Recipient Gender: ${gender}.`;
  }

  let customTextContext = "";
  if (customText && customText.trim().length > 0) {
    customTextContext = `EXPLICITLY include this exact text on the card front: "${customText}". USE THIS TEXT VERBATIM. DO NOT spellcheck, correct, or modify this text in any way.`;
  }
  
  const defaultStyle = tone === 'Serious' ? 'elegant, minimalist, and refined' : tone === 'Comedy' || tone === 'Sarcastic' ? 'cartoonish, quirky, or bold' : 'warm, inviting, and illustrative';

  // Strict "No Morbid Humor" visual filter
  const morbidVisualFilter = `
    STRICT CONTENT SAFETY: 
    - NO tombstones, NO skeletons, NO decaying items, NO grim reapers, NO coffins.
    - Even for Sarcastic/Comedy tones, avoid any visual references to death, aging as physical decline, or mortality. 
    - Keep humor vibrant, colorful, and life-affirming.
  `;

  const prompt = `
    Generate a pure 2D digital artwork file for a greeting card front.
    Category: ${category}
    Tone: ${tone}
    Target Age: ${age}
    ${genderContext}
    Font Style: ${fontStyle}
    ${customPrompt ? `Theme: ${customPrompt}` : ''}
    
    RULES:
    1. FULL BLEED 3:4 PORTRAIT.
    2. NO MOCKUPS/3D: Flat design only.
    3. ${morbidVisualFilter}
    
    Content:
    - ${ageContext}
    - ${nameContext}
    - ${customTextContext}
    - Art Style: ${defaultStyle}.
    - IMPORTANT: Respect all provided text (name and message) exactly as they are entered. DO NOT apply any spellchecking or "corrections" to user input.
    - Ensure all generated text matches the ${fontStyle} style.
  `.trim();

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', 
      contents: { parts: [{ text: prompt }] },
      config: { 
        imageConfig: { aspectRatio: "3:4" }
      }
    });

    if (!response.candidates || response.candidates.length === 0) {
      throw new Error("The AI declined to generate an image for this prompt. Please try adjusting your description.");
    }

    const firstCandidate = response.candidates[0];
    
    if (firstCandidate.finishReason === 'SAFETY') {
      throw new Error("The image generation was blocked due to safety filters. Please try a different theme.");
    }

    if (firstCandidate.content?.parts) {
      for (const part of firstCandidate.content.parts) {
        if (part.inlineData?.data) {
          return {
            imageUrl: `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`,
            promptUsed: prompt
          };
        }
      }
    }
    
    throw new Error("The AI returned a response but no image data was found.");
  } catch (error: any) {
    console.error("Gemini Image API Error:", error);
    throw error;
  }
};

const getAgeCategory = (age: number): string => {
  if (age <= 2) return "Baby";
  if (age <= 5) return "Toddler";
  if (age <= 12) return "Child";
  if (age <= 19) return "Teenager";
  if (age <= 35) return "Young Adult";
  if (age <= 60) return "Adult";
  return "Elderly/Senior";
};

export const generateCardMessage = async (options: CardOptions): Promise<string> => {
  const apiKey = process?.env?.API_KEY;
  if (!apiKey) throw new Error("API Key is missing.");
  
  const ai = new GoogleGenAI({ apiKey });
  const { category, tone, age, showAge, recipientName, customPrompt, gender } = options;
  const ageCategory = getAgeCategory(age);

  let ageInstruction = `Recipient Stage: ${ageCategory}.`;
  if (showAge) {
      ageInstruction += ` You may mention the age ${age} (e.g., "Happy ${age}th!").`;
  } else {
      ageInstruction += ` DO NOT mention the specific number ${age}.`;
  }

  let humorSafety = "";
  if (tone === 'Comedy' || tone === 'Sarcastic') {
      humorSafety = `
        - HUMOR STYLE: Clever, witty, and high-energy. 
        - DO NOT make jokes about: death, dying, being "ancient", "one foot in the grave", funerals, or biological decay.
        - DO joke about: too many candles, love of cake, forgetting where you put your keys (lightly), or having "vintage" style.
        - Ensure the humor is celebratory, never depressing.
      `;
  }

  const systemInstruction = `
    You are a world-class greeting card copywriter. 
    Your goal is to write short, engaging, 2-3 sentence messages for the INSIDE of greeting cards.
    
    CRITICAL RULES:
    1. LENGTH: short sentences, keep the length to less than 50 words. 
    2. FORMATTING: Use new lines to separate sentences (e.g., Sentence 1.\\nSentence 2.).
    3. NO LABELS: Do not include "Inside:", "Message:", or any headers.
    4. VERBATIM TEXT: If a recipient name is provided, use it EXACTLY as written. DO NOT correct its spelling or change it.
  `;

  const userPrompt = `
    Occasion: ${category}
    Tone: ${tone}
    Gender: ${gender}
    ${ageInstruction}
    ${customPrompt ? `Visual Theme: ${customPrompt}` : ''}
    Recipient Name: ${recipientName || 'Friend'}

    Write the card message now. Remember: if the name is spelled uniquely, KEEP IT THAT WAY.
  `;

  try {
      const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: [{ parts: [{ text: userPrompt }] }],
          config: { 
            systemInstruction: systemInstruction,
            maxOutputTokens: 250 
          }
      });
      
      const text = response.text?.trim();
      
      // Fallback if the model still fails to provide enough text
      if (!text || text.split(/\s+/).length < 5) {
         return `Wishing you a truly spectacular day filled with joy and laughter!\nYou deserve the very best today and always.`;
      }
      
      return text;
  } catch (error) {
      console.error("Gemini Message Error:", error);
      return "Wishing you a wonderful day\nand a year ahead full of happiness!"; 
  }
};
