import { ChatShell } from "./components/chat/ChatShell.jsx";

export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#05070d] text-slate-100">
      <div className="fixed inset-0 circuit-grid" />
      <div className="fixed inset-0 scanlines" />
      <ChatShell />
    </main>
  );
}
