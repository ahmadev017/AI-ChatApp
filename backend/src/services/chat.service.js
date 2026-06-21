import { env } from "../config/env.js";
import {
  buildChatMessages,
  getCleanUserMessage,
  sanitizeHistory
} from "../models/chat.model.js";
import { streamChatCompletion } from "./groq.service.js";

export async function getChatStream({ language, message: rawMessage, mode, history: rawHistory }) {
  const message = getCleanUserMessage(rawMessage);
  const history = sanitizeHistory(rawHistory);

  if (!message) {
    const error = new Error("Message is required.");
    error.status = 400;
    throw error;
  }

  if (!env.groqApiKey) {
    const error = new Error(
      "Missing GROQ_API_KEY. Add it to node-ai/backend/.env and restart the server."
    );
    error.status = 500;
    throw error;
  }

  const messages = buildChatMessages({ history, language, message, mode });
  const stream = await streamChatCompletion(messages);
  return stream;
}
