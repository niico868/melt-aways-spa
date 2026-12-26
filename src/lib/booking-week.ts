import type { BookingDay, BookingSlot } from "@/components/orbui/booking-card";
import {
  formatTime,
  isDateDisabled,
  salonToday,
  toIso,
  weekdayOf,
  type Busy,
} from "./booking-slots";

/** The salon's booking API takes bookings up to this many days ahead. */
export const MAX_DAYS_AHEAD = 120;

export type SalonHours = { days: number[]; open: string; close: string };
export const DEFAULT_HOURS: SalonHours = { days: [2, 3, 4, 5, 6], open: "10:00", close: "16:00" };

export const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + (m || 0);
};
export const hhmmOf = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

const addDays = (date: string, n: number) =>
  new Date(Date.parse(`${date}T12:00:00Z`) + n * 86400000).toISOString().slice(0, 10);

/** The Sunday that starts the week a date is in. */
export const weekOf = (date: string) => addDays(date, -weekdayOf(date));
export const shiftWeek = (week: string, by: number) => addDays(week, by * 7);

/** The salon's open days in a week. Past days are left in, so the card always has the same columns. */
export const openDaysOf = (week: string, hours: SalonHours) =>
  Array.from({ length: 7 }, (_, i) => addDays(week, i)).filter((d) =>
    hours.days.includes(weekdayOf(d)),
  );

/** True when at least one open day of the week can still be booked. */
export function weekIsBookable(week: string, hours: SalonHours, now = Date.now()): boolean {
  const last = addDays(salonToday(now), MAX_DAYS_AHEAD - 1);
  return openDaysOf(week, hours).some((d) => !isDateDisabled(d, hours.days, now) && d <= last);
}

const part = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });

export const fullDate = (date: string) =>
  `${part(date, { weekday: "long" })} ${part(date, { day: "numeric", month: "long" })}`;
export const slotText = (slot: BookingSlot) =>
  `${fullDate(slot.day)}, ${formatTime(hhmmOf(slot.start))}`;

export function weekRange(days: string[]): string {
  const short = (d: string) => part(d, { day: "numeric", month: "short" });
  return days.length > 1 ? `${short(days[0])} to ${short(days[days.length - 1])}` : short(days[0]);
}

/** Appointments in minutes from midnight salon time, clipped to opening hours, touching ones joined. */
export function busyMinutes(date: string, busy: Busy[], hours: SalonHours): [number, number][] {
  const open = minutesOf(hours.open);
  const close = minutesOf(hours.close);
  const midnight = Date.parse(toIso(date, "00:00"));
  const out: [number, number][] = [];
  const blocks = busy
    .map((b): [number, number] => [
      Math.max(open, Math.floor((Date.parse(b.starts_at) - midnight) / 60000)),
      Math.min(close, Math.ceil((Date.parse(b.ends_at) - midnight) / 60000)),
    ])
    .filter(([a, b]) => b > a)
    .sort((x, y) => x[0] - y[0]);
  for (const [a, b] of blocks) {
    const last = out[out.length - 1];
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

/**
 * The days the booking card draws. `busy[date]` is null for a day whose times could not be read
 * (or that the salon closed), which shows as full so nobody books blind.
 */
export function cardDays(opts: {
  dates: string[];
  busy: Record<string, Busy[] | null | undefined>;
  hours: SalonHours;
  now?: number;
}): BookingDay[] {
  const { dates, busy, hours, now = Date.now() } = opts;
  const open = minutesOf(hours.open);
  const close = minutesOf(hours.close);
  const last = addDays(salonToday(now), MAX_DAYS_AHEAD - 1);
  return dates.map((date) => {
    const taken = busy[date];
    const shut = taken === null || isDateDisabled(date, hours.days, now) || date > last;
    const blocks: Busy[] = shut
      ? [{ starts_at: toIso(date, hours.open), ends_at: toIso(date, hours.close) }]
      : [...(taken ?? [])];
    // Bookings need an hour's notice: block the part of today that is gone
    const soonest = now + 3600000;
    if (!shut && soonest > Date.parse(toIso(date, hours.open)))
      blocks.push({
        starts_at: toIso(date, hours.open),
        ends_at: new Date(soonest).toISOString(),
      });
    return {
      id: date,
      weekday: part(date, { weekday: "short" }),
      date: Number(date.slice(8)),
      full: fullDate(date),
      busy: open < close ? busyMinutes(date, blocks, hours) : [],
    };
  });
}

/** First free start in the days given, for the time the card proposes. */
export function firstFree(days: BookingDay[], durationMin: number, hours: SalonHours) {
  const open = minutesOf(hours.open);
  const close = minutesOf(hours.close);
  for (const d of days)
    for (let t = open; t + durationMin <= close; t += 30)
      if (!d.busy.some(([a, b]) => t < b && t + durationMin > a)) return { day: d.id, start: t };
  return null;
}
