import { env } from "../config/env.js";

const ALLOWED_ROLES = new Set(["user", "assistant"]);
const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 4000;

const CHAT_MODES = {
  tutor: {
    label: "Tutor",
    prompt:
      "Act as a patient tutor. Teach concepts step by step, ask guiding questions when useful, and explain code in beginner-friendly language."
  },
  code_reviewer: {
    label: "Code Reviewer",
    prompt:
      "Act as a senior code reviewer. Focus on correctness, bugs, readability, maintainability, security, and practical improvements. Be direct but kind."
  },
  career_coach: {
    label: "Career Coach",
    prompt:
      "Act as a career coach for a developer learning AI. Give portfolio, interview, learning-path, freelancing, and client-facing advice."
  }
};

const CHAT_LANGUAGES = {
  en: "Respond in English.",
  ur: "Respond in Urdu. Use clear, natural Urdu, and keep technical keywords in English when that helps understanding."
};

export function getCleanUserMessage(message) {
  return typeof message === "string" ? message.trim() : "";
}

export function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];

  return history
    .filter((message) => {
      return (
        message &&
        ALLOWED_ROLES.has(message.role) &&
        typeof message.content === "string" &&
        message.content.trim().length > 0
      );
    })
    .slice(-MAX_HISTORY_MESSAGES)
    .map((message) => ({
      role: message.role,
      content: message.content.slice(0, MAX_MESSAGE_LENGTH)
    }));
}

export function getChatMode(mode) {
  return CHAT_MODES[mode] ? mode : "tutor";
}

export function getChatLanguage(language) {
  return CHAT_LANGUAGES[language] ? language : "en";
}

export function buildSystemPrompt({ mode, language }) {
  const cleanMode = getChatMode(mode);
  const cleanLanguage = getChatLanguage(language);
      
  return [
    env.systemPrompt,
    `Mode: ${CHAT_MODES[cleanMode].label}. ${CHAT_MODES[cleanMode].prompt}`,
    CHAT_LANGUAGES[cleanLanguage]
  ].join("\n\n");
}


export function buildChatMessages({ history, language, message, mode }) {
  const response = buildSystemPrompt({ mode, language })
  console.log(response)
  return [
    { role: "system", content: buildSystemPrompt({ mode, language }) },
    ...history,
    { role: "user", content: message }
  ];
}
