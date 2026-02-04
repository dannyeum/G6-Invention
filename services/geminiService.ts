
import { GoogleGenAI, Type } from "@google/genai";
import { Excuse, ExcuseTone } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateExcuses = async (subject: string, detail: string, tone: ExcuseTone): Promise<Excuse[]> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    당신은 초등학생의 숙제 문제를 해결해주는 '핑계 천재'입니다.
    다음 정보를 바탕으로 선생님께 말씀드릴 '그럴싸한 핑계' 3가지를 만들어주세요.
    
    과목: ${subject}
    진짜 이유: ${detail}
    말투 느낌: ${tone} (professional:똑똑하게, pitiful:불쌍하게, scientific:복잡한박사님처럼, creative:재미있는 상상력)
    
    [규칙]
    1. 초등학생이 실제로 할 법한 말이어야 합니다.
    2. 너무 거짓말 같지 않으면서도 상황을 모면할 수 있어야 합니다.
    3. 결과는 반드시 한국어로 작성하세요.
    4. 제목은 짧고 강렬하게 지어주세요.
  `;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: '핑계의 짧은 제목' },
            content: { type: Type.STRING, description: '선생님께 말할 핑계 내용' },
            tone: { type: Type.STRING, description: '이 핑계의 성격' }
          },
          required: ['title', 'content', 'tone']
        }
      }
    }
  });

  const rawJson = response.text;
  const parsed = JSON.parse(rawJson);
  
  return parsed.map((item: any, index: number) => ({
    ...item,
    id: `excuse-${Date.now()}-${index}`
  }));
};

export const createChatSession = (systemInstruction: string) => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction,
    }
  });
};
