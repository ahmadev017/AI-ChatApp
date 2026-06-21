import Cpu from "lucide-react/dist/esm/icons/cpu.js";
import { useChat } from "../../hooks/useChat.js";
import { ChatControls } from "./ChatControls.jsx";
import { ChatHeader } from "./ChatHeader.jsx";
import { ChatInput } from "./ChatInput.jsx";
import { MessageList } from "./MessageList.jsx";

export function ChatShell() {
  const {
    error,
    exportConversation,
    input,
    isStreaming,
    language,
    mode,
    messages,
    sendMessage,
    setInput,
    setLanguage,
    setMode
  } = useChat();

  return (
    <section className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-5 sm:px-6 lg:px-8">
      <ChatHeader />

      <div className="flex min-h-0 flex-1 flex-col rounded border border-slate-700/70 bg-slate-950/75 shadow-panel backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
          <div className="flex items-center gap-2 font-mono text-xs uppercase text-slate-300">
            <Cpu className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            Neural Session
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(103,232,249,0.9)]" />
            {isStreaming ? "Streaming" : "Ready"}
          </div>
        </div>

        <ChatControls
          isStreaming={isStreaming}
          language={language}
          mode={mode}
          onExportConversation={exportConversation}
          onLanguageChange={setLanguage}
          onModeChange={setMode}
        />

        <MessageList isStreaming={isStreaming} messages={messages} />

        {error && (
          <div className="mx-4 mb-3 rounded border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-100">
            {error}
          </div>
        )}

        <ChatInput input={input} isStreaming={isStreaming} onInputChange={setInput} onSendMessage={sendMessage} />
      </div>
    </section>
  );
}
