import { TIMEZONE } from "./site";

export type SessionLite = { exercise_slug: string | null; journey_day: number | null; created_at: string };

const dayKey = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: TIMEZONE, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

export function computeProgress(sessions: SessionLite[]) {
  const completedDays = new Set<number>();
  const practiced = new Set<string>();
  const days = new Set<string>();
  for (const s of sessions) {
    if (s.journey_day) completedDays.add(s.journey_day);
    if (s.exercise_slug) practiced.add(s.exercise_slug);
    days.add(dayKey(new Date(s.created_at)));
  }

  let currentDay = 1;
  while (currentDay <= 30 && completedDays.has(currentDay)) currentDay++;

  // Sequência: dias seguidos com prática, contando de hoje (ou de ontem, se ainda não praticou hoje).
  const today = new Date();
  const practicedToday = days.has(dayKey(today));
  let streak = 0;
  const cursor = new Date(today);
  if (!practicedToday) cursor.setUTCDate(cursor.getUTCDate() - 1);
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }

  return {
    completedDays,
    completedCount: completedDays.size,
    currentDay: Math.min(currentDay, 30),
    journeyDone: completedDays.size >= 30,
    practiced,
    practicedToday,
    streak,
  };
}

export function formatDate(iso: string, withTime = false) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIMEZONE,
    day: "2-digit",
    month: "short",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
  }).format(new Date(iso));
}
