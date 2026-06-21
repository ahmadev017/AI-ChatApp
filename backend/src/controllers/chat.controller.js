import { setSseHeaders, writeSseDone, writeSseEvent } from "../utils/sse.js";
import { getChatStream } from "../services/chat.service.js";

export async function streamChat(req, res) {
  const message = req.body?.message;
  const history = req.body?.history;
  const mode = req.body?.mode;
  const language = req.body?.language;
  let stream;

  try {
    stream = await getChatStream({ language, message, mode, history });
    setSseHeaders(res);
    req.on("close", () => {
      if (stream?.return) stream.return();
    });
    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content || "";
      if (text) writeSseEvent(res, { type: "token", text });
    }
    writeSseDone(res);
    res.end();
  } catch (error) {
    console.error(error);
    if (error?.status === 400) {
      return res.status(400).json({ error: error.message });
    }
    if (!res.headersSent) setSseHeaders(res);
    writeSseEvent(res, {
      type: "error",
      error: error?.message || "The AI stream failed. Please try again."
    });
    writeSseDone(res);
    res.end();
  }
}
