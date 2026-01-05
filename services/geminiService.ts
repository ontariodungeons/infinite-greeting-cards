
import { GoogleGenAI } from "@google/genai";
import { CardOptions } from "../types";

export const generateCardImage = async (options: CardOptions): Promise<string> => {
  // Initialize inside the function to avoid top-level issues and ensure fresh key usage
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const { category, tone, age, showAge, recipientName, customPrompt, customText, fontStyle } = options;

  // Construct a detailed prompt for the image generation model
  let ageContext = "";
  if (showAge) {
    ageContext = `Prominently feature the number "${age}" in the design as a central visual element. The typography for the number should match the ${tone} tone and be in a ${fontStyle} style.`;
  } else {
    ageContext = `Do NOT explicitly show the number "${age}" as text. However, use the age of ${age} to determine the appropriate visual complexity, art style, and themes (e.g., childish for young kids, trendy for teens, sophisticated for adults, classic for seniors).`;
  }

  let nameContext = "";
  if (recipientName && recipientName.trim().length > 0) {
    nameContext = `Personalize the card by including the recipient's name "${recipientName}" in the design. Integrate it naturally into the artwork's typography, using a ${fontStyle} font style.`;
  }

  let customTextContext = "";
  if (customText && customText.trim().length > 0) {
    customTextContext = `EXPLICITLY include this exact text on the card front: "${customText}". Use a beautiful and legible ${fontStyle} font style for this text. ${recipientName ? `Ensure it coordinates well with the recipient's name "${recipientName}".` : ''}`;
  }
  
  const defaultStyle = tone === 'Serious' ? 'elegant, minimalist, and refined' : tone === 'Comedy' || tone === 'Sarcastic' ? 'cartoonish, quirky, or bold' : 'warm, inviting, and illustrative';

  const prompt = `
    Design a PRINT-READY, FULL-BLEED front cover for a greeting card.
    Category: ${category}
    Tone: ${tone}
    Target Recipient Age: ${age}
    Font Style Theme: ${fontStyle}
    ${customPrompt ? `Additional User Request: ${customPrompt}` : ''}
    
    LAYOUT INSTRUCTIONS:
    - Aspect Ratio: 3:4 (Vertical Portrait).
    - FULL BLEED: The artwork must cover 100% of the canvas from edge to edge.
    - NO BORDERS: Do not include white borders or frames unless explicitly requested.
    - FLAT DESIGN: Produce the raw 2D image file that would be sent to a printer. 
    - NO MOCKUPS: Do not render the card sitting on a table, do not show paper texture perspective, do not show shadows cast by the card.
    
    Visual Instructions:
    - Create high-quality, professional greeting card art.
    - Typography Instruction: Use a ${fontStyle} style for ALL text elements.
    - ${ageContext}
    - ${nameContext}
    - ${customTextContext}
    - ${customPrompt ? `IMPORTANT: Prioritize the user's requested theme/style: "${customPrompt}".` : ''}
    - Art Style: ${customPrompt ? `Blend the user's request with a style that is ${defaultStyle}.` : defaultStyle}
    - Unless specified by custom text, include short, legible greeting text on the card that fits the "${tone}" tone and "${category}" occasion. 
    - Ensure all text is spelled correctly, legible, and consistent with the ${fontStyle} style.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image', 
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    // Parse the response to find the inline image data
    if (response.candidates && response.candidates.length > 0) {
        const parts = response.candidates[0].content?.parts;
        if (parts) {
            for (const part of parts) {
                if (part.inlineData && part.inlineData.data) {
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                }
            }
        }
    }

    throw new Error("No image data found in the response.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
