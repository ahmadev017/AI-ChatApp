import { useState } from "react";
import Bot from "lucide-react/dist/esm/icons/bot.js";
import Check from "lucide-react/dist/esm/icons/check.js";
import Copy from "lucide-react/dist/esm/icons/copy.js";
import Sparkles from "lucide-react/dist/esm/icons/sparkles.js";
import UserRound from "lucide-react/dist/esm/icons/user-round.js";
import { Avatar } from "../ui/Avatar.jsx";
import { copyText } from "../../utils/copyText.js";

export function MessageBubble({ message }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";

  async function handleCopy() {
    if (!message.content) return;

    const success = await copyText(message.content);
    if (!success) return;

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1300);
  }

  return (
    <article className={`flex animate-float-in gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <Avatar icon={<Bot className="h-5 w-5" />} />}
      <div
        className={`max-w-[82%] rounded px-4 py-3 text-sm leading-6 sm:max-w-[72%] sm:text-base ${
          isUser
            ? "border border-fuchsia-300/30 bg-fuchsia-400/10 text-fuchsia-50"
            : "border border-cyan-300/25 bg-slate-900/90 text-slate-100 shadow-neon"
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            {message.content ? (
              <p className="whitespace-pre-wrap break-words">{message.content}</p>
            ) : (
              <div className="flex items-center gap-2 text-cyan-100/70">
                <Sparkles className="h-4 w-4 animate-pulse" aria-hidden="true" />
                Initializing response stream
              </div>
            )}
          </div>
          {message.content && (
            <button
              type="button"
              onClick={handleCopy}
              className="grid h-8 w-8 shrink-0 place-items-center rounded border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyan-300/50 hover:text-cyan-100"
              aria-label="Copy message"
              title="Copy message"
            >
              {copied ? <Check className="h-4 w-4 text-emerald-200" /> : <Copy className="h-4 w-4" />}
            </button>
          )}
        </div>
      </div>
      {isUser && <Avatar icon={<UserRound className="h-5 w-5" />} user />}
    </article>
  );
}
