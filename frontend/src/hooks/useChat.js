import { useMemo, useState } from "react";
import { STARTER_MESSAGES } from "../constants/chat.js";
import { streamChatMessage } from "../services/chatApi.js";
import { exportConversationToTxt } from "../utils/exportConversation.js";

export function useChat() {
  const [messages, setMessages] = useState(STARTER_MESSAGES);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("tutor");
  const [language, setLanguage] = useState("en");
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState("");

  const history = useMemo(
    () =>
      messages
        .filter((message) => message.role === "user" || message.role === "assistant")
        .map(({ role, content }) => ({ role, content })),
    [messages]
  );

  async function sendMessage(event) {
    event?.preventDefault();
    const cleanInput = input.trim();

    if (!cleanInput || isStreaming) return;

    const userMessage = createMessage("user", cleanInput);
    const assistantId = crypto.randomUUID();
    const assistantMessage = { id: assistantId, role: "assistant", content: "" };

    setMessages((current) => [...current, userMessage, assistantMessage]);
    setInput("");
    setError("");
    setIsStreaming(true);

    try {
      await streamChatMessage({
        language,
        message: cleanInput,
        mode,
        history,
        onToken: (text) => appendToAssistantMessage(assistantId, text)
      });
    } catch (streamError) {
      const errorMessage = streamError?.message || "Something went wrong while streaming.";
      setError(errorMessage);
      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId && !message.content
            ? { ...message, content: `Connection error: ${errorMessage}` }
            : message
        )
      );
    } finally {
      setIsStreaming(false);
    }
  }

  function appendToAssistantMessage(assistantId, text) {
    setMessages((current) =>
      current.map((message) => (message.id === assistantId ? { ...message, content: message.content + text } : message))
    );
  }

  return {
    error,
    input,
    isStreaming,
    language,
    mode,
    messages,
    exportConversation: () => exportConversationToTxt({ language, messages, mode }),
    sendMessage,
    setInput,
    setLanguage,
    setMode
  };
}

function createMessage(role, content) {
  return {
    id: crypto.randomUUID(),
    role,
    content
  };
}
