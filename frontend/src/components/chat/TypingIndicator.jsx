export function TypingIndicator() {
  return (
    <div className="flex items-center gap-3 pl-12 font-mono text-xs uppercase text-cyan-100/70">
      <span className="typing-dot" />
      <span className="typing-dot [animation-delay:150ms]" />
      <span className="typing-dot [animation-delay:300ms]" />
      <span>Receiving signal</span>
    </div>
  );
}
