
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY as string;
const ai = new GoogleGenAI({ apiKey });

const handleError = (error: unknown, context: string): never => {
    console.error(`Error in ${context}:`, error);
    if (error instanceof Error) {
        throw new Error(`An error occurred with the Gemini API: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
};

export const generatePortrait = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [{ text: prompt }],
            },
            config: {
                imageConfig: {
                    aspectRatio: '3:4',
                },
            },
        });

        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content?.parts || []) {
                if (part.inlineData && part.inlineData.data) {
                    return part.inlineData.data;
                }
            }
        }

        throw new Error("No image was generated. The model may have refused the request due to safety policies.");

    } catch (error) {
        handleError(error, "generatePortrait");
    }
};

export const editPortrait = async (base64ImageData: string, mimeType: string, prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64ImageData,
                            mimeType: mimeType,
                        },
                    },
                    { text: prompt },
                ],
            },
            config: {
                imageConfig: {
                    aspectRatio: '3:4',
                },
            },
        });
        
        let textResponse = '';
        if (response.candidates && response.candidates.length > 0) {
            for (const part of response.candidates[0].content?.parts || []) {
                if (part.inlineData && part.inlineData.data) {
                    return part.inlineData.data;
                }
                if (part.text) {
                    textResponse += part.text;
                }
            }
        }
        
        const errorMessage = textResponse 
            ? `Model returned text instead of an image: "${textResponse}"`
            : "No image was returned from the edit request. The model may have refused the request.";

        throw new Error(errorMessage);

    } catch (error) {
        handleError(error, "editPortrait");
    }
};
