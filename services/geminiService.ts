import { GoogleGenAI } from "@google/genai";
import { RefactorConfig, FileData, RefactorResult } from "../types";

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key chưa được cấu hình. Vui lòng kiểm tra biến môi trường.");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzeAndRefactorCode = async (
  files: FileData[],
  config: RefactorConfig
): Promise<RefactorResult> => {
  try {
    const ai = getAIClient();
    
    // We only process the first file for this demo to keep token usage managed, 
    // but in a real app, we'd bundle them all.
    const primaryFile = files[0]; 

    const prompt = `
      ĐÓNG VAI: Bạn là 'Code Genesis' - Một AI Refactoring Engine siêu việt.
      NHIỆM VỤ: Tái cấu trúc mã nguồn sau đây dựa trên các yêu cầu cụ thể.

      THÔNG TIN ĐẦU VÀO:
      - Ngôn ngữ hiện tại: ${primaryFile.language}
      - Tên file: ${primaryFile.name}
      - Nội dung code gốc:
      \`\`\`
      ${primaryFile.content}
      \`\`\`

      CẤU HÌNH YÊU CẦU (USER CONFIGURATION):
      1. Ngôn ngữ đích (Target Language): ${config.targetLanguage}
      2. Chiến lược Refactor (Strategy): ${config.refactorStrategy}
      3. Quy tắc đặt tên (Naming Convention): ${config.namingConvention}
      4. Framework mục tiêu (Target Framework): ${config.targetFramework}
      5. Kiến trúc mới (Architecture): ${config.architecture}
      6. Yêu cầu thêm: ${config.additionalInstructions}

      YÊU CẦU ĐẦU RA (JSON FORMAT):
      Hãy trả về kết quả dưới dạng JSON thuần túy (không có markdown formatting như \`\`\`json) với cấu trúc sau:
      {
        "refactoredCode": "Toàn bộ code mới đã được viết lại",
        "explanation": "Giải thích chi tiết các thay đổi chính (bằng tiếng Việt, giọng văn chuyên gia, súc tích)"
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const resultText = response.text;
    if (!resultText) throw new Error("Không nhận được phản hồi từ AI.");

    const parsed = JSON.parse(resultText);

    return {
      original: primaryFile.content,
      refactored: parsed.refactoredCode || "// Lỗi khi sinh code",
      explanation: parsed.explanation || "Không có giải thích chi tiết."
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
