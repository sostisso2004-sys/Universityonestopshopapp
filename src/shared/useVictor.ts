import { useEffect, useRef, useState } from "react";
import { askVictor, errorMessage, readAnswer, type Turn, type VictorScreen } from "./victor";

export interface Message {
  from: "student" | "victor";
  text: string;
  screen?: VictorScreen;
  failed?: boolean;
}

export function useVictor() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const controller = useRef<AbortController | null>(null);

  useEffect(() => () => controller.current?.abort(), []);

  const ask = async (question: string) => {
    const text = question.trim();
    if (!text || busy) return;
    const history: Turn[] = [...messages.filter((m) => !m.failed), { from: "student" as const, text }].map((m) => ({
      role: m.from === "student" ? "user" : "assistant",
      content: m.text,
    }));
    const before: Message[] = [...messages, { from: "student", text }];
    const show = (reply: Omit<Message, "from">) => setMessages([...before, { from: "victor", ...reply }]);
    setMessages(before);
    setBusy(true);
    const ctl = new AbortController();
    controller.current = ctl;
    let latest = "";
    try {
      const raw = await askVictor(history, { signal: ctl.signal, onText: (t) => show(readAnswer((latest = t))) });
      show(readAnswer(raw));
    } catch (e) {
      const code = (e as { code: string }).code;
      if (code === "cancelled") {
        if (latest) show(readAnswer(latest));
      } else show({ text: errorMessage(code), failed: true });
    } finally {
      setBusy(false);
    }
  };

  return { messages, busy, ask, stop: () => controller.current?.abort() };
}
