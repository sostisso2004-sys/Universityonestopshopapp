import { shuttle, type DayGroup, type RouteId } from "./shuttle";
import { courses } from "./campus";

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function minutes(time: string): number {
  const [clock, half] = time.split(" ");
  const [h, m] = clock.split(":").map(Number);
  return ((h % 12) + (half === "PM" ? 12 : 0)) * 60 + m;
}

export const nowMinutes = (d: Date) => d.getHours() * 60 + d.getMinutes();

export function dayGroup(day: number): DayGroup {
  return day === 0 || day === 6 ? "satSun" : day === 5 ? "fri" : "monThu";
}

export function wait(mins: number): string {
  if (mins < 1) return "now";
  if (mins < 60) return `in ${mins} min`;
  const h = Math.floor(mins / 60);
  return `in ${h} h${mins % 60 ? ` ${mins % 60} min` : ""}`;
}

// Next trip leaving Molloy, looking up to a week ahead.
export function nextShuttle(route: RouteId, now: Date) {
  for (let ahead = 0; ahead <= 7; ahead++) {
    const day = (now.getDay() + ahead) % 7;
    const trip = shuttle[route].trips[dayGroup(day)].find(([leaves]) => leaves && (ahead > 0 || minutes(leaves) > nowMinutes(now)));
    if (trip) {
      const leaves = trip[0]!;
      return { leaves, back: trip[1], day, today: ahead === 0, when: ahead === 0 ? wait(minutes(leaves) - nowMinutes(now)) : ahead === 1 ? "tomorrow" : dayNames[day] };
    }
  }
  return null;
}

export function nextClass(now: Date) {
  for (let ahead = 0; ahead <= 7; ahead++) {
    const day = (now.getDay() + ahead) % 7;
    const found = courses
      .filter((c) => c.days.includes(day) && c.time && (ahead > 0 || minutes(c.time) > nowMinutes(now)))
      .sort((a, b) => minutes(a.time!) - minutes(b.time!))[0];
    if (found) return { ...found, day, ahead };
  }
  return null;
}
