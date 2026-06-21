import Send from "lucide-react/dist/esm/icons/send.js";

export function ChatInput({ input, isStreaming, onInputChange, onSendMessage }) {
  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSendMessage();
    }
  }

  return (
    <form onSubmit={onSendMessage} className="border-t border-slate-800 p-3 sm:p-4">
      <div className="flex gap-3 rounded border border-cyan-400/20 bg-slate-900/90 p-2 focus-within:border-cyan-300/70 focus-within:shadow-neon">
        <textarea
          value={input}
          onChange={(event) => onInputChange(event.target.value)}
          onKeyDown={handleKeyDown}
          rows="1"
          placeholder="Transmit a message..."
          className="max-h-32 min-h-11 flex-1 resize-none bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-slate-500 sm:text-base"
          disabled={isStreaming}
        />
        <button
          type="submit"
          disabled={!input.trim() || isStreaming}
          className="grid h-11 w-11 shrink-0 place-items-center rounded border border-cyan-300/40 bg-cyan-300/15 text-cyan-100 transition hover:bg-cyan-300/25 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
          title="Send message"
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
