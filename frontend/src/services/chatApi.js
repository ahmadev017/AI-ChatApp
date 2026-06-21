import { API_URL } from "../constants/chat.js";
import { readSseStream } from "../utils/readSseStream.js";

export async function streamChatMessage({ language, message, mode, history, onToken }) {
  const response = await fetch(`${API_URL}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ language, message, mode, history })
  });

  if (!response.ok || !response.body) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  await readSseStream(response.body, (eventData) => {
    if (eventData === "[DONE]") return;

    const payload = JSON.parse(eventData);

    if (payload.type === "error") {
      throw new Error(payload.error);
    }

    if (payload.text) {
      onToken(payload.text);
    }
  });
}
