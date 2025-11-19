
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { GeneratedApp } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    console.error("Clé API manquante. Veuillez la définir dans les variables d'environnement.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const appGenerationSchema = {
    type: Type.OBJECT,
    properties: {
        appName: {
            type: Type.STRING,
            description: "Un nom créatif et court pour l'application."
        },
        appDescription: {
            type: Type.STRING,
            description: "Une description d'une phrase de ce que fait l'application."
        },
        appCode: {
            type: Type.STRING,
            description: "Un code HTML autonome avec CSS et JavaScript intégrés. Le CSS doit être dans une balise <style> et le JS dans une balise <script>. Le code doit remplir tout le corps (body) de la page."
        }
    },
    required: ["appName", "appDescription", "appCode"]
};


export const createApp = async (prompt: string): Promise<GeneratedApp> => {
    try {
        const systemInstruction = "Vous êtes un développeur web expert. Un utilisateur veut une application. En fonction de sa demande, générez un objet JSON avec trois clés : 'appName' (un nom créatif), 'appDescription' (une courte description), et 'appCode' (une chaîne unique de code HTML/CSS/JS autonome qui implémente l'application). Le code ne doit pas dépendre de ressources externes et doit être entièrement fonctionnel en lui-même.";

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction,
                responseMimeType: "application/json",
                responseSchema: appGenerationSchema,
            },
        });

        const jsonText = response.text.trim();
        const generatedApp = JSON.parse(jsonText) as GeneratedApp;
        
        // Basic validation
        if (!generatedApp.appName || !generatedApp.appDescription || !generatedApp.appCode) {
            throw new Error("La réponse de l'IA est malformée.");
        }

        return generatedApp;

    } catch (error) {
        console.error("Erreur de l'API Gemini (création d'application) : ", error);
        throw new Error("Désolé, l'IA n'a pas pu construire cette application. Essayez une autre idée.");
    }
};

export const askGemini = async (prompt: string): Promise<string> => {
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                // Disable thinking for faster responses in the terminal
                thinkingConfig: { thinkingBudget: 0 }
            }
        });
        return response.text;
    } catch (error) {
        console.error("Erreur de l'API Gemini : ", error);
        return "Désolé, une erreur est survenue lors de la communication avec l'IA.";
    }
};

export const describeImage = async (base64Image: string, mimeType: string, prompt: string): Promise<string> => {
    try {
        const imagePart = {
            inlineData: {
                mimeType: mimeType,
                data: base64Image,
            },
        };

        const textPart = {
            text: prompt,
        };

        const response: GenerateContentResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: { parts: [textPart, imagePart] },
        });

        return response.text;

    } catch (error) {
        console.error("Erreur de l'API Gemini (Vision) : ", error);
        return "Désolé, je n'ai pas pu analyser cette image.";
    }
};