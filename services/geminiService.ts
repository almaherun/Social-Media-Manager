import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

let ai: GoogleGenAI | null = null;

// Initialize the AI client safely. If the API key is missing, `ai` will remain null.
// This prevents the entire application from crashing on startup if the key is not provided.
if (API_KEY) {
    try {
        ai = new GoogleGenAI({ apiKey: API_KEY });
    } catch (error) {
        console.error("Failed to initialize GoogleGenAI, a common cause is an invalid API Key format:", error);
    }
} else {
    console.warn("API_KEY environment variable not set. Gemini API calls will fail.");
}

const checkAiClient = () => {
    if (!ai) {
        // This error will be caught by the calling function's try...catch block.
        throw new Error("لم يتم تكوين مفتاح API بشكل صحيح. يرجى التحقق من الإعدادات.");
    }
}

export const generateText = async (prompt: string): Promise<string> => {
  try {
    checkAiClient();
    const response = await ai!.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `أنت مساعد إبداعي متخصص في كتابة منشورات لوسائل التواصل الاجتماعي باللغة العربية. قم بإنشاء منشور جذاب بناءً على الوصف التالي: "${prompt}"`
    });
    return response.text;
  } catch (error) {
    console.error("Error generating text:", error);
    if (error instanceof Error) {
        throw error; // Re-throw the specific error from checkAiClient or the API call
    }
    throw new Error("فشل في إنشاء النص. يرجى المحاولة مرة أخرى.");
  }
};

export const generateImage = async (prompt: string): Promise<string> => {
    try {
      checkAiClient();
      const response = await ai!.models.generateImages({
          model: 'imagen-4.0-generate-001',
          prompt: prompt,
          config: {
            numberOfImages: 1,
            outputMimeType: 'image/jpeg',
            aspectRatio: '1:1',
          },
      });
  
      if (!response.generatedImages?.[0]?.image?.imageBytes) {
        console.warn("Image generation did not return an image, possibly due to safety filters.", response);
        throw new Error("فشل إنشاء الصورة. قد يكون الوصف مخالفًا لسياسات الأمان أو غير واضح. يرجى محاولة وصف مختلف.");
      }

      const base64ImageBytes = response.generatedImages[0].image.imageBytes;
      return `data:image/jpeg;base64,${base64ImageBytes}`;
    } catch (error) {
      console.error("Error generating image:", error);
      // Preserve our custom or specific error message if it exists.
      if (error instanceof Error) {
        throw error;
      }
      throw new Error("فشل في إنشاء الصورة. يرجى المحاولة مرة أخرى.");
    }
  };
  
// FIX: Add generateContentIdeas function to generate content ideas using Gemini API with a JSON response schema.
export const generateContentIdeas = async (baseText: string): Promise<{ category: string, prompt: string }[]> => {
    try {
      checkAiClient();
      const response = await ai!.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: `بناءً على الموضوع التالي: "${baseText}"، قم بتوليد 5 أفكار متنوعة للمحتوى مناسبة لوسائل التواصل الاجتماعي. يجب أن تكون الأفكار عبارة عن طلبات (prompts) يمكن استخدامها مباشرة لتوليد محتوى. لكل فكرة، حدد فئة (category) مناسبة (مثال: نصيحة، سؤال، قائمة، قصة).`,
          config: {
              responseMimeType: "application/json",
              responseSchema: {
                  type: Type.ARRAY,
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          category: {
                              type: Type.STRING,
                              description: 'فئة الفكرة (مثال: نصيحة، سؤال، قائمة، قصة).',
                          },
                          prompt: {
                              type: Type.STRING,
                              description: 'نص الفكرة أو الطلب لتوليد المحتوى.',
                          },
                      },
                  },
              },
          },
      });
      
      const jsonStr = response.text.trim();
      if (!jsonStr) {
          throw new Error("لم يتم إرجاع أي أفكار من النموذج.");
      }
  
      try {
          const ideas = JSON.parse(jsonStr);
          return ideas;
      } catch(e) {
          console.error("Failed to parse JSON response from Gemini:", jsonStr);
          throw new Error("فشل في تحليل استجابة النموذج. قد تكون الاستجابة غير صالحة.");
      }
    } catch (error) {
      console.error("Error generating content ideas:", error);
      if (error instanceof Error) {
          throw error; // Re-throw the specific error from checkAiClient or the API call
      }
      throw new Error("فشل في توليد الأفكار. يرجى المحاولة مرة أخرى.");
    }
};

const VIDEO_POLLING_INTERVAL = 5000; // 5 seconds
const reassuringMessages = [
    "جارٍ إعداد المشهد الأولي...",
    "يتم الآن توليد الإطارات الرئيسية...",
    "الذكاء الاصطناعي يعمل على تحريك الصور...",
    "تتم عملية التصيير والمونتاج الآن...",
    "اللمسات الأخيرة على الفيديو الخاص بك...",
    "شارفنا على الانتهاء، شكرًا لصبرك."
];

export const generateVideo = async (prompt: string, onProgress: (message: string) => void): Promise<string> => {
    try {
        checkAiClient();
        onProgress(reassuringMessages[0]);
        let operation = await ai!.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: `إنشاء فيديو عالي الجودة ومناسب لوسائل التواصل الاجتماعي بناءً على الوصف التالي: "${prompt}"`,
            config: {
              numberOfVideos: 1
            }
        });

        let messageIndex = 1;
        while (!operation.done) {
            onProgress(reassuringMessages[messageIndex % reassuringMessages.length]);
            messageIndex++;
            await new Promise(resolve => setTimeout(resolve, VIDEO_POLLING_INTERVAL));
            operation = await ai!.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            throw new Error("فشل توليد الفيديو. لم يتم إرجاع رابط صالح.");
        }
        
        return `${downloadLink}&key=${API_KEY}`;
    } catch (error) {
        console.error("Error generating video:", error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error("فشل في إنشاء الفيديو. يرجى المحاولة مرة أخرى.");
    }
}
