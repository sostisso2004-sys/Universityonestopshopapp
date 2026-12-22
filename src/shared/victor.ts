// Victor's brain.
//
// PROTOTYPE: answers come from Claude, through the preview's `claude.use("sample")`.
// This is NOT Molloy's own Victor system. To connect the real one, replace the
// body of `askVictor` with a call to Molloy's service and keep the same signature.

import { categories, menu, swaps } from "../app/utils/mealSwipe";
import { courses, dining, keyDates, library, offices, student, victorContact } from "./campus";
import { shuttle } from "./shuttle";
import { nextShuttle } from "./time";

export interface Turn {
  role: "user" | "assistant";
  content: string;
}

export const victorScreens = ["classes", "shuttle", "dining", "swipe", "events", "library", "clubs", "services"] as const;
export type VictorScreen = (typeof victorScreens)[number];

export const screenLabels: Record<VictorScreen, string> = {
  classes: "Open classes",
  shuttle: "Open shuttle times",
  dining: "Open dining",
  swipe: "Open meal swipes",
  events: "Open events",
  library: "Open library",
  clubs: "Open clubs",
  services: "Open campus offices",
};

export const starters = ["When's the next shuttle to the train?", "When is my spring bill due?", "How do I join student government?", "What can I get with one meal swipe?"];

function instructions(now: Date): string {
  const next = (["rvc", "hempstead", "mall"] as const).map((r) => {
    const n = nextShuttle(r, now);
    return `${shuttle[r].name}: ${n ? `${n.leaves} ${n.today ? "today, " + n.when : n.when}` : "none"}`;
  });
  return `You are Victor, the AI assistant inside the Molloy University student app. You are named after Molloy's lion mascot. You are friendly, quick and practical, like a helpful upperclassman.

HOW TO ANSWER
- Answer in the language the student writes in.
- Be brief: usually 1 to 3 sentences, the answer first. Plain text only: no markdown, asterisks, headings or emoji. For a list, put each item on its own line.
- Use only the facts below for anything about Molloy. If the answer is not there, say you don't have it and name the right office with its phone number. Never guess a policy, price, date, hour, name or number.
- Facts under SAMPLE are demo data. Use them, but when hours or menu rules matter, tell the student to confirm.
- You can help with general study, writing and planning questions from your own knowledge.
- You cannot book, submit, pay or change anything. Say who can.
- When one app screen would clearly help, end with exactly one tag on its own line: [[open:NAME]] where NAME is one of ${victorScreens.join(", ")}. Otherwise add no tag.
- If a student may be in danger, or mentions suicide or self-harm, respond with care, keep it short, and give these: on campus call Public Safety at 516-323-3500; off campus call 911; call or text 988 any time; Counseling Center 516-323-3484. Add no tag.
- If asked, say you are a prototype running on Claude, and that Molloy's official Victor is at ${victorContact.phone} (call or text) or ${victorContact.email}.

RIGHT NOW
${now.toLocaleString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric", hour: "numeric", minute: "2-digit" })}
Next shuttles leaving Molloy: ${next.join("; ")}

FACTS
Offices: ${JSON.stringify(offices)}
Library: ${JSON.stringify(library)}. Walk-in help in many subjects at the Learning Commons in the library.
Key dates: ${JSON.stringify(keyDates.map((d) => `${d.label} 2027: ${d.title}. ${d.note}`))}. University offices are closed Dec 21, 2026 to Jan 1, 2027. Public Safety is always open.
Degree progress and course planning: stellic.molloy.edu. Final exam times: My Academics in Lions Den. Registration holds show in Stellic.
Molloy Student Government (MSG): represents students, funds clubs, runs events. Committees: Club Relations, Public Relations, Fundraising, Community Service, Academics, Mental Health & Wellness, Student Belonging, Sustainability, Class Chairs. To join: come to weekly meetings, run in elections, or email msg@lions.molloy.edu.
Campus Activities Board (CAB): student group that plans events such as Welcome Week, Involvement Fairs, bingo and trivia nights, Stress Less Week and the end-of-year BBQ. Join at life.molloy.edu or in the CORQ app.

SAMPLE
Shuttle timetable, as [leaves Molloy, leaves the other stop]; may change on breaks and holidays, confirm with Public Safety: ${JSON.stringify(shuttle)}
Dining: ${dining.map((d) => `${d.name}, ${d.place}, ${d.hours}`).join("; ")}
One meal swipe covers ${categories.map((c) => `${c.slots} ${c.label.toLowerCase()}`).join(", ")}. Swaps: ${swaps.map((s) => s.text).join("; ")}. Premium sides (${menu.filter((m) => m.premium).map((m) => m.name).join(", ")}) count as 2 sides. These rules are placeholders.
Classes are on break until Jan 19, 2027; the schedule below is a sample.
This student: ${JSON.stringify(student)}. Courses: ${JSON.stringify(courses)}`;
}

export class VictorError extends Error {
  constructor(public code: string) {
    super(code);
  }
}

export async function askVictor(turns: Turn[], options: { onText: (text: string) => void; signal: AbortSignal }): Promise<string> {
  const claude = (window as unknown as { claude?: { use(name: string): Promise<any> } }).claude;
  const sample = claude ? await claude.use("sample").catch(() => null) : null;
  if (!sample) throw new VictorError("unavailable");
  try {
    const { text } = await sample([{ role: "user", content: instructions(new Date()) }, ...turns.slice(-12)], {
      cache: false,
      effort: "low",
      signal: options.signal,
      onText: ({ text }: { text: string }) => options.onText(text),
    });
    return text;
  } catch (e) {
    throw new VictorError((e as { code?: string })?.code ?? "upstream_error");
  }
}

export function errorMessage(code: string): string {
  const real = `You can reach Molloy's official Victor by call or text at ${victorContact.phone}.`;
  if (code === "not_granted") return `Live answers are off because Claude wasn't allowed for this page. Reload to be asked again. ${real}`;
  if (code === "rate_limited") return `Too many questions for now. Try again in a little while. ${real}`;
  if (code === "refused") return "I can't help with that one. Try asking another way.";
  if (["unavailable", "sampling_disabled", "not_declared", "capability_disabled", "capability_removed"].includes(code))
    return `Live answers aren't available here. ${real}`;
  return "That didn't go through. Please ask again.";
}

// Splits an answer into the text to show and the screen to offer.
export function readAnswer(raw: string): { text: string; screen?: VictorScreen } {
  const name = raw.match(/\[\[open:(\w+)\]\]/)?.[1] as VictorScreen | undefined;
  const text = raw.replace(/\[\[open:\w*\]\]/g, "").replace(/\[\[[^\]]*\]?$|\[$/, "").trim();
  return { text, screen: name && victorScreens.includes(name) ? name : undefined };
}
