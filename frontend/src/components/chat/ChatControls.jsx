import Download from "lucide-react/dist/esm/icons/download.js";
import { CHAT_LANGUAGES, CHAT_MODES } from "../../constants/chat.js";

export function ChatControls({
  isStreaming,
  language,
  mode,
  onExportConversation,
  onLanguageChange,
  onModeChange
}) {
  return (
    <div className="grid gap-3 border-b border-slate-800 bg-slate-950/45 px-4 py-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
      <label className="grid gap-1 text-xs font-medium text-slate-300">
        System prompt
        <select
          value={mode}
          onChange={(event) => onModeChange(event.target.value)}
          disabled={isStreaming}
          className="h-10 rounded border border-cyan-400/20 bg-slate-900 px-3 text-sm text-cyan-50 outline-none transition focus:border-cyan-300/70 disabled:opacity-50"
        >
          {CHAT_MODES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-1 text-xs font-medium text-slate-300">
        Language
        <select
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
          disabled={isStreaming}
          className="h-10 rounded border border-cyan-400/20 bg-slate-900 px-3 text-sm text-cyan-50 outline-none transition focus:border-cyan-300/70 disabled:opacity-50"
        >
          {CHAT_LANGUAGES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button
        type="button"
        onClick={onExportConversation}
        className="inline-flex h-10 items-center justify-center gap-2 rounded border border-emerald-300/25 bg-emerald-300/10 px-3 text-sm font-medium text-emerald-100 transition hover:bg-emerald-300/20"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        Export .txt
      </button>
    </div>
  );
}
