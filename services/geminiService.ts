
import { GoogleGenAI, Type } from "@google/genai";
import type { VocabularyItem } from '../types';

const fetchVocabulary = async (): Promise<VocabularyItem[]> => {
    const mockData: VocabularyItem[] = [
        { word: "Hello", translation: "مرحباً", example: "Hello, how are you?", arabicDefinition: "تحية تستخدم عند لقاء شخص ما." },
        { word: "Book", translation: "كتاب", example: "I am reading a book.", arabicDefinition: "مجموعة من الأوراق المكتوبة أو المطبوعة والمجمعة معًا." },
        { word: "Water", translation: "ماء", example: "Please give me some water.", arabicDefinition: "سائل شفاف عديم اللون والرائحة، أساسي للحياة." },
        { word: "Friend", translation: "صديق", example: "He is my best friend.", arabicDefinition: "شخص تربطك به علاقة مودة وثقة." },
        { word: "School", translation: "مدرسة", example: "The children are at school.", arabicDefinition: "مكان يتعلم فيه الطلاب." },
    ];

    if (!process.env.API_KEY) {
        console.error("API_KEY is not set in environment variables.");
        // Return mock data if API key is not available
        return mockData;
    }
    
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const schema = {
        type: Type.ARRAY,
        items: {
            type: Type.OBJECT,
            properties: {
                word: { type: Type.STRING, description: "The English word." },
                translation: { type: Type.STRING, description: "The Arabic translation of the word." },
                example: { type: Type.STRING, description: "A simple English sentence using the word." },
                arabicDefinition: { type: Type.STRING, description: "A simple definition or explanation of the word in Arabic." },
            },
            required: ["word", "translation", "example", "arabicDefinition"],
        },
    };
    
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Generate a list of 50 common English vocabulary words for an Arabic speaker who is a beginner. For each word, provide the English word, its Arabic translation, a simple example sentence in English demonstrating its use, and a simple definition of the word in Arabic. Provide the output as a JSON array.",
            config: {
                responseMimeType: "application/json",
                responseSchema: schema,
            },
        });
        
        const jsonText = response.text.trim();
        const vocabularyList = JSON.parse(jsonText);
        return vocabularyList;
    } catch (error) {
        console.error("Error fetching vocabulary from Gemini API:", error);
         // Return mock data as a fallback
        return mockData;
    }
};

export { fetchVocabulary };