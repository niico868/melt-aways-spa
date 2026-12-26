import { useEffect, useMemo, useRef, useState } from "react";
import { BookingCard, type BookingSlot } from "@/components/orbui/booking-card";
import { BOOKING_API_URL } from "@/lib/booking-api";
import { nextOpenDate, salonToday, type Busy } from "@/lib/booking-slots";
import {
  cardDays,
  DEFAULT_HOURS,
  firstFree,
  hhmmOf,
  minutesOf,
  openDaysOf,
  shiftWeek,
  slotText,
  weekIsBookable,
  weekOf,
  weekRange,
  type SalonHours,
} from "@/lib/booking-week";
import { SITE } from "@/lib/site";

export type SalonTime = { date: string; time: string };

/** One day's appointments from the salon calendar. null when closed or unreadable. */
async function readDay(date: string): Promise<{ busy: Busy[] | null; failed: boolean }> {
  try {
    const r = await fetch(`${BOOKING_API_URL}?date=${date}`);
    if (!r.ok) return { busy: null, failed: true };
    const j = await r.json();
    return { busy: j.closed ? null : (j.busy ?? []), failed: false };
  } catch {
    return { busy: null, failed: true };
  }
}

/** The OrbUI booking card, filled with the salon dashboard's live free times. */
export function SalonTimeCard({
  durationMin,
  hours = DEFAULT_HOURS,
  value,
  onChange,
  refresh = 0,
  action,
  note = "Slide the block to change the time.",
}: {
  durationMin: number;
  hours?: SalonHours;
  value: SalonTime | null;
  onChange: (value: SalonTime | null) => void;
  /** Change it to read the calendar again, e.g. after a time was taken. */
  refresh?: number;
  action?: string;
  note?: string;
}) {
  const [week, setWeek] = useState(() => weekOf(value?.date ?? nextOpenDate(hours.days)));
  const [busy, setBusy] = useState<Record<string, Busy[] | null>>({});
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  // Until the visitor turns a page themselves, skip past weeks with nothing free
  const browsing = useRef(false);

  const dates = useMemo(() => openDaysOf(week, hours), [week, hours]);
  const ready = dates.every((d) => d in busy);
  const days = useMemo(() => cardDays({ dates, busy, hours }), [dates, busy, hours]);
  const suggested = useMemo(() => firstFree(days, durationMin, hours), [days, durationMin, hours]);

  useEffect(() => {
    let live = true;
    const today = salonToday();
    setFailed(false);
    setBusy({});
    void Promise.all(
      dates.map(
        async (d) => [d, d < today ? { busy: null, failed: false } : await readDay(d)] as const,
      ),
    ).then((all) => {
      if (!live) return;
      setBusy(Object.fromEntries(all.map(([d, r]) => [d, r.busy])));
      setFailed(all.some(([, r]) => r.failed));
    });
    return () => {
      live = false;
    };
  }, [dates, refresh, attempt]);

  const later = shiftWeek(week, 1);
  const earlier = shiftWeek(week, -1);
  const canLater = weekIsBookable(later, hours);
  useEffect(() => {
    if (ready && !failed && !suggested && !value && !browsing.current && canLater) setWeek(later);
  }, [ready, failed, suggested, value, canLater, later]);

  const turn = (to: string) => () => {
    browsing.current = true;
    setWeek(to);
  };

  if (failed && !value)
    return (
      <div role="alert" className="rounded-card border border-border/60 bg-card p-6 card-shadow">
        <p className="text-ink">We couldn't load the open times just now.</p>
        <p className="mt-1 text-sm text-taupe">
          Please try again, or call or WhatsApp us at {SITE.phone}.
        </p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="mt-4 h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          Try again
        </button>
      </div>
    );

  return (
    <BookingCard
      status={ready ? "ready" : "loading"}
      days={days}
      suggested={suggested ?? { day: dates[0], start: minutesOf(hours.open) }}
      length={durationMin}
      from={minutesOf(hours.open)}
      to={minutesOf(hours.close)}
      note={note}
      action={action}
      summary={slotText}
      range={weekRange(dates)}
      onEarlier={weekIsBookable(earlier, hours) ? turn(earlier) : undefined}
      onLater={canLater ? turn(later) : undefined}
      answer={value ? { day: value.date, start: minutesOf(value.time) } : null}
      onAnswer={(slot: BookingSlot | null) =>
        onChange(slot ? { date: slot.day, time: hhmmOf(slot.start) } : null)
      }
    />
  );
}
