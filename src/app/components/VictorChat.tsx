import { ArrowUp, Square, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { useVictor } from "../../shared/useVictor";
import { victorContact } from "../../shared/campus";
import { screenLabels, starters, type VictorScreen } from "../../shared/victor";

const paths: Record<VictorScreen, string> = {
  classes: "/academics",
  shuttle: "/shuttle-schedule",
  dining: "/campus",
  swipe: "/meal-swipe",
  events: "/events",
  library: "/library",
  clubs: "/campus",
  services: "/campus",
};

export function VictorChat({ showButton }: { showButton: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const { messages, busy, ask, stop } = useVictor();
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight });
  }, [messages, busy, isOpen]);

  const send = () => {
    ask(question);
    setQuestion("");
  };

  if (!isOpen)
    return showButton ? (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-4 h-12 px-5 bg-[#820028] text-white rounded-full shadow-lg font-semibold z-40"
      >
        Ask Victor
      </button>
    ) : null;

  const waiting = busy && messages[messages.length - 1]?.from === "student";

  return (
    <div
      role="dialog"
      aria-label="Ask Victor"
      className="fixed bottom-20 right-4 left-4 max-w-md mx-auto h-[540px] max-h-[calc(100vh-7rem)] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col z-40"
    >
      <div className="bg-[#820028] text-white px-4 py-3 rounded-t-2xl flex items-center justify-between">
        <div>
          <h2 className="font-semibold">Victor</h2>
          <p className="text-xs text-red-100">Molloy's AI assistant (prototype)</p>
        </div>
        <button onClick={() => setIsOpen(false)} aria-label="Close" className="p-2">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div ref={list} className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite">
        <p className="w-fit max-w-[85%] px-4 py-2 rounded-2xl rounded-bl-sm bg-gray-100 text-gray-900 text-sm">Hey Lion! How can I help?</p>
        {messages.length === 0 &&
          starters.map((s) => (
            <button key={s} onClick={() => ask(s)} className="block text-left text-sm text-[#820028] border border-[#820028]/30 rounded-xl px-3 py-2">
              {s}
            </button>
          ))}
        {messages.map((m, i) => (
          <div key={i} className={m.from === "student" ? "flex justify-end" : ""}>
            <div
              className={`w-fit max-w-[85%] px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${
                m.from === "student" ? "bg-[#820028] text-white rounded-br-sm" : "bg-gray-100 text-gray-900 rounded-bl-sm"
              }`}
            >
              {m.text}
            </div>
            {m.screen && (
              <Link to={paths[m.screen]} onClick={() => setIsOpen(false)} className="inline-block mt-2 text-sm font-semibold text-[#820028] underline">
                {screenLabels[m.screen]}
              </Link>
            )}
          </div>
        ))}
        {waiting && <p className="text-sm text-gray-500">Victor is thinking...</p>}
      </div>

      <form
        className="p-3 border-t border-gray-200"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <div className="flex gap-2">
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            aria-label="Your question"
            placeholder="Ask Victor anything"
            className="flex-1 min-w-0 px-4 py-2 bg-gray-50 border border-gray-300 rounded-full text-base"
          />
          {busy ? (
            <button type="button" onClick={stop} aria-label="Stop" className="w-11 h-11 bg-gray-800 text-white rounded-full flex items-center justify-center">
              <Square className="w-4 h-4" />
            </button>
          ) : (
            <button type="submit" aria-label="Send" className="w-11 h-11 bg-[#820028] text-white rounded-full flex items-center justify-center">
              <ArrowUp className="w-5 h-5" />
            </button>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">AI can be wrong. Official Victor: {victorContact.phone}</p>
      </form>
    </div>
  );
}
