import Bot from "lucide-react/dist/esm/icons/bot.js";
import Zap from "lucide-react/dist/esm/icons/zap.js";

export function ChatHeader() {
  return (
    <header className="mb-5 flex items-center justify-between gap-4 rounded border border-cyan-400/20 bg-slate-950/70 px-4 py-3 shadow-panel backdrop-blur">
      <div className="flex min-w-0 items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded border border-cyan-300/40 bg-cyan-300/10 shadow-neon">
          <Bot className="h-6 w-6 text-cyan-200" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h1 className="truncate font-display text-lg font-semibold tracking-normal text-white sm:text-2xl">
            RoboChat Console
          </h1>
          <p className="truncate font-mono text-xs text-cyan-100/70 sm:text-sm">
            Groq SSE stream | llama-3.1-8b-instant
          </p>
        </div>
      </div>
      <div className="hidden items-center gap-2 rounded border border-emerald-300/20 bg-emerald-300/10 px-3 py-2 font-mono text-xs text-emerald-100 sm:flex">
        <Zap className="h-4 w-4" aria-hidden="true" />
        LIVE API
      </div>
    </header>
  );
}
