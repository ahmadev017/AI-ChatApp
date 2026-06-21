import Groq from "groq-sdk";
import { env } from "../config/env.js";

let groq;

function getGroqClient() {
  if (!groq) {
    groq = new Groq({ apiKey: env.groqApiKey });
  }

  return groq;
}

export function streamChatCompletion(messages) {
  return getGroqClient().chat.completions.create({
    model: env.groqModel,
    messages,
    temperature: 0.7,
    max_completion_tokens: 1024,
    stream: true
  });
}
