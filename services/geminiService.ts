
import { GoogleGenAI, Type } from "@google/genai";
import { ArticleCategory, SEOData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSEOArticle = async (topic: string, category: ArticleCategory) => {
  const model = 'gemini-3-flash-preview';

  const response = await ai.models.generateContent({
    model,
    contents: `Write a high-quality, SEO-optimized article about "${topic}" in the category "${category}". 
    The article should be engaging, informative, and structured with headings. 
    Focus on search engine discoverability.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: 'Catchy SEO-optimized headline' },
          content: { type: Type.STRING, description: 'Full article body in Markdown format' },
          seo: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
              slug: { type: Type.STRING }
            },
            required: ['title', 'metaDescription', 'keywords', 'slug']
          }
        },
        required: ['title', 'content', 'seo']
      }
    }
  });

  return JSON.parse(response.text);
};

export const generateArticleImage = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A clean, modern professional editorial illustration for an article titled: ${prompt}` }]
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
    return `https://picsum.photos/seed/${Math.random()}/800/450`;
  }
};
