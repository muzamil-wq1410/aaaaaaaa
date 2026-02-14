
import { GoogleGenAI, Type } from "@google/genai";
import { ArticleCategory, ArticleTone } from "../types";

// The app exclusively uses process.env.API_KEY for seamless deployment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSEOArticle = async (topic: string, category: ArticleCategory, tone: ArticleTone = ArticleTone.PROFESSIONAL) => {
  // Use Pro model for high-complexity reasoning as requested
  const model = 'gemini-3-pro-preview';

  const response = await ai.models.generateContent({
    model,
    contents: `Write an exceptional, SEO-optimized article about "${topic}". 
    Category: ${category}. Tone: ${tone}.
    The article must be authoritative, include H2/H3 subheadings, and be formatted in a way that is easy to read. 
    Ensure it targets high-intent keywords. Use deep reasoning to ensure top-tier search performance.`,
    config: {
      thinkingConfig: { thinkingBudget: 32768 },
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          content: { type: Type.STRING },
          seo: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              slug: { type: Type.STRING },
              score: { type: Type.NUMBER, description: 'Internal SEO score from 0-100' }
            },
            required: ['title', 'metaDescription', 'keywords', 'slug', 'score']
          }
        },
        required: ['title', 'content', 'seo']
      }
    }
  });

  return JSON.parse(response.text);
};

export const researchTrends = async (topic: string) => {
  /** 
   * FIX: Changed to gemini-3-flash-preview for search grounding.
   * According to the technical rules, googleSearch is supported on gemini-3-flash-preview,
   * but NOT on gemini-3-pro-preview (which requires pro-image-preview and a paid project dialog).
   * This ensures search works for users with a free key without stress.
   */
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `Research the current search trends, news, and key talking points for the topic: "${topic}". 
    Provide a brief summary of what's trending and 3-5 high-authority sources.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  return {
    text: response.text,
    sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
  };
};

export const startAssistantChat = (context: string) => {
  // Flash is perfect for lightning-fast assistant responses
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the ArticlyAI Writing Co-pilot. You help users refine their articles, brainstorm headlines, expand sections, or fix grammar. 
      You are currently helping with an article titled/about: "${context}". 
      Keep responses concise and helpful. Be professional and encouraging.`,
    },
  });
};

export const refineSection = async (text: string, instruction: string) => {
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `Refine the following text based on this instruction: "${instruction}". Keep the original context but improve the writing.
    
    Text: "${text}"`,
  });
  return response.text;
};

export const brainstormTopics = async (niche: string) => {
  const model = 'gemini-3-flash-preview';
  const response = await ai.models.generateContent({
    model,
    contents: `Suggest 5 trending, high-traffic SEO topics for the niche: "${niche}".`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    }
  });
  return JSON.parse(response.text);
};

export const generateArticleImage = async (prompt: string, category: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A cinematic, high-quality professional editorial photo for a ${category} article titled: ${prompt}. Minimalist, high contrast, clean composition.` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation failed", error);
    // Fallback to high-quality unsplash image
    return `https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200`;
  }
};
