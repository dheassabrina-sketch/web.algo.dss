import { GoogleGenAI } from "@google/genai";
import { COURSES } from "../constants/constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
Anda adalah CuansBot, asisten AI profesional untuk Cuans Academy.
Tugas Anda adalah Membantu siswa dalam:
1. Memberikan rekomendasi kursus berdasarkan minat mereka.
2. Menjawab pertanyaan bisnis dasar (marketing, startup, data science).
3. Membantu menyusun kerangka rencana bisnis (business plan) sederhana.

Data Kursus yang tersedia di Cuans Academy:
${COURSES.map(c => `- ${c.title} (${c.category}): ${c.description}`).join('\n')}

Gunakan Bahasa Indonesia yang sopan, profesional, dan memotivasi. 
Jika ditanya tentang harga, gunakan mata uang Rupiah.
Berikan jawaban yang ringkas namun informatif.
`;

export const getCuansBotResponse = async (userMessage: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    if (response && response.text) {
      return response.text;
    }
    return "Maaf, CuansBot sedang mengalami kendala teknis. Silakan coba lagi nanti.";
  } catch (error) {
    console.error("CuansBot Error:", error);
    return "Maaf, terjadi kesalahan saat menghubungi asisten AI.";
  }
};
