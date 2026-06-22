import "dotenv/config";

export const env = {
  port: Number(process.env.PORT) || 3001,
  clientOrigin: process.env.CLIENT_ORIGIN || "https://ai-chat-app-vyy7.vercel.app",
  groqApiKey: process.env.GROQ_API_KEY || "",
  groqModel: "llama-3.1-8b-instant",
  systemPrompt:
    "You are RoboGuide, a concise, friendly AI assistant for a student learning full-stack AI development. Explain clearly, stay practical, and encourage useful next steps."
};
