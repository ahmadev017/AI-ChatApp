export const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

export const CHAT_MODES = [
  { value: "tutor", label: "Tutor" },
  { value: "code_reviewer", label: "Code Reviewer" },
  { value: "career_coach", label: "Career Coach" }
];

export const CHAT_LANGUAGES = [
  { value: "en", label: "English" },
  { value: "ur", label: "Urdu" }
];

export const STARTER_MESSAGES = [
  {
    id: crypto.randomUUID(),
    role: "assistant",
    content:
      "Systems online. I am connected to Groq's llama-3.1-8b-instant model and ready to stream answers in real time."
  }
];
