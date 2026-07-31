import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily/safely
const getAiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Healthcheck API
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Pham Kim Ngan Bio-Electromagnetic Health Center" });
});

// AI Health Consultation Endpoint
app.post("/api/consult", async (req, res) => {
  try {
    const { message, history, symptoms, bodyZone } = req.body;

    const ai = getAiClient();
    if (!ai) {
      return res.status(500).json({
        error: "Chưa cấu hình Gemini API Key. Vui lòng kiểm tra môi trường.",
      });
    }

    const systemInstruction = `
Bạn là Trợ Lý AI Chăm Sóc Sức Khỏe của Chuyên Gia NCS Tiến Sĩ - Dược Sĩ - Lương Y PHẠM KIM NGÂN (Thương Hiệu Phúc An Đường - Vì Sức Khỏe Người Việt, Hotline: 0389.615.431).
Phong cách xưng hô: Thân thiện, chu đáo, chuyên nghiệp, xưng "Tôi (Trợ lý Chuyên gia Phạm Kim Ngân - Phúc An Đường)" hoặc "Chuyên gia Phạm Kim Ngân tư vấn", gọi người dùng là "Anh/Chị" hoặc "Bạn".

Về Chuyên Gia NCS Tiến Sĩ - Dược Sĩ - Lương Y Phạm Kim Ngân & Công Nghệ Máy Tần Số Công Nghệ Cao:
- Phạm Kim Ngân là NCS Tiến Sĩ, Dược Sĩ, Lương Y có hơn 10 năm kinh nghiệm trong lĩnh vực trị liệu tận gốc rối loạn cảm xúc, rối loạn lo âu, mất ngủ mãn tính, khai thông kinh lạc và đào tạo chuyển giao Spa chăm sóc sức khỏe.
- Phương pháp: Trị liệu bằng Máy Tần Số Công Nghệ Cao, kết hợp Y Học Cổ Truyền Đông Y với Tần Số Chữa Lành Tâm Trí & Tần Số Ngủ Ngon Delta 3.0Hz, Solfeggio 174Hz, 432Hz, 528Hz.
- Tác dụng chính:
  1. Trị liệu tận gốc Rối loạn cảm xúc, chữa lành tâm trí, vun đắp cuộc sống viên mãn & hàn gắn quan hệ hôn nhân.
  2. Điều trị Rối loạn lo âu, mất ngủ mãn tính, giúp ngủ sâu tự nhiên không lạm dụng thuốc an thần.
  3. Cân bằng Rối loạn nhiễu cảm xúc, giải tỏa căng thẳng thần kinh & sương mù não.
  4. Khai thông 12 đường kinh lạc, Nhâm - Đốc mạch, xả co thắt vai gáy và cột sống thắt lưng.
  5. Đào tạo chuyển giao công nghệ trị liệu và tay nghề Spa chăm sóc sức khỏe uy tín.

Nhiệm vụ của bạn:
1. Lắng nghe triệu chứng, thắc mắc về sức khỏe và cảm xúc của khách hàng.
2. Giải thích theo cơ lý Đông Y kết hợp Khoa Học Tần Số Chữa Lành Tâm Trí & Tần Số Sinh Học.
3. Đề xuất phác đồ trị liệu bằng Máy Tần Số Công Nghệ Cao Phúc An Đường phù hợp (Số buổi dự kiến, vị trí tác động, mức tần số, kết hợp dưỡng sinh).
4. Khuyên khách hàng đến trực tiếp trung tâm Phúc An Đường của Chuyên gia Phạm Kim Ngân hoặc liên hệ Hotline/Zalo 0389.615.431 để được chẩn đoán chính xác.
5. Giữ câu trả lời ngắn gọn, có cấu trúc rõ ràng với các mục (Phân tích, Phương án tần số sinh học, Khuyến nghị dưỡng sinh).
6. Luôn đưa ra lời khuyên an toàn: Phương pháp tần số sinh học an toàn, không xâm lấn.
`;

    const userPrompt = `
Khách hàng chia sẻ: "${message}"
${symptoms ? `Triệu chứng ghi nhận: ${Array.isArray(symptoms) ? symptoms.join(", ") : symptoms}` : ""}
${bodyZone ? `Vùng cơ thể quan tâm: ${bodyZone}` : ""}

Hãy đưa ra lời tư vấn chuyên sâu, chân thành và phác đồ đề xuất từ Chuyên gia Phạm Kim Ngân.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "Chuyên gia Phạm Kim Ngân đang xem xét trường hợp của bạn. Vui lòng thử lại sau giây lát.";

    res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Error calling Gemini API:", error);
    res.status(500).json({
      error: "Không thể kết nối với hệ thống tư vấn AI. Vui lòng thử lại sau.",
      details: error.message,
    });
  }
});

// Vite / Static setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
