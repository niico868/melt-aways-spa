import { motion } from "framer-motion";
import { useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { AnimatedNumber } from "@/components/orbui/animated-number";
import {
  AnswerButton,
  AnswerIcon,
  AnswerCard,
  AnswerFoot,
  AnswerHead,
  AnswerSlot,
  holdPointer,
  useAnswer,
  type AnswerProps,
} from "@/components/orbui/answer-card";
import { useMotion } from "@/components/orbui/lib/motion";
import { icons } from "@/components/orbui/lib/icons";
import { cn } from "@/lib/utils";

/** Times are minutes from midnight: 10:30 is 630. */
export type BookingDay = {
  id: string;
  weekday: string;
  date: number;
  /** Said in full, e.g. “Tuesday 12 January”. */ full: string;
  busy: [from: number, to: number][];
};
export type BookingSlot = { day: string; start: number };

export type BookingCardProps = AnswerProps<BookingSlot> & {
  days: BookingDay[];
  /** The time the agent proposes. */
  suggested: BookingSlot;
  /** Minutes the meeting takes. */
  length?: number;
  /** Start and end of the day shown. */
  from?: number;
  to?: number;
  note?: string;
  /** Said while the free times load. */
  doing?: string;
  /** The button that settles the time. */
  action?: string;
  /** The chosen time in words, for the folded line. */
  summary?: (slot: BookingSlot) => string;
  /** The days shown, e.g. "29 Dec to 2 Jan", with arrows to the weeks either side. */
  range?: string;
  onEarlier?: () => void;
  onLater?: () => void;
};

const STEP = 30;
const digits = (min: number) =>
  `${((Math.floor(min / 60) + 11) % 12) + 1}:${String(min % 60).padStart(2, "0")}`;
const half = (min: number) => (min < 720 ? "AM" : "PM");
const clock = (min: number) => `${digits(min)} ${half(min)}`;

/** Your days with the meetings already on them. Slide the block along: it only stops where you're free. */
export function BookingCard({
  status = "ready",
  days,
  suggested,
  length = 45,
  from = 540,
  to = 1020,
  note,
  doing = "Checking open times",
  action = "Choose this time",
  summary,
  range,
  onEarlier,
  onLater,
  answer: given,
  onAnswer,
  locked,
  className,
}: BookingCardProps) {
  const m = useMotion();
  const [answer, setAnswer] = useAnswer(given, onAnswer);
  const ready = status === "ready";
  const track = useRef<HTMLDivElement>(null);
  const [held, setHeld] = useState<BookingSlot | null>(null);
  const span = to - from;

  const free = useMemo(() => {
    const open = (d: BookingDay) => {
      const starts: number[] = [];
      for (let t = from; t + length <= to; t += STEP)
        if (!d.busy.some(([a, b]) => t < b && t + length > a)) starts.push(t);
      return starts;
    };
    return Object.fromEntries(days.map((d) => [d.id, open(d)]));
  }, [days, from, to, length]);

  const nearest = (list: number[], t: number) =>
    list.reduce((a, b) => (Math.abs(b - t) < Math.abs(a - t) ? b : a), list[0]);
  // A held time can stop being free (another week, a longer treatment, someone else booked it):
  // fall back to the suggestion, then to the nearest free start that day
  const wanted = answer ?? (held && free[held.day]?.length ? held : suggested);
  const day = days.find((d) => d.id === wanted.day) ?? days[0];
  const starts = free[day.id];
  const slot = answer ?? {
    day: day.id,
    start:
      starts.includes(wanted.start) || !starts.length
        ? wanted.start
        : nearest(starts, wanted.start),
  };
  const none = ready && !days.some((d) => free[d.id].length);

  const drag = (e: PointerEvent) => {
    const box = track.current?.getBoundingClientRect();
    if (!box || !ready || !starts.length) return;
    const start = nearest(starts, from + ((e.clientX - box.left) / box.width) * span - length / 2);
    if (start !== slot.start) setHeld({ day: day.id, start });
  };

  const onKey = (e: KeyboardEvent) => {
    const i = starts.indexOf(slot.start);
    const next = {
      ArrowRight: i + 1,
      ArrowUp: i + 1,
      ArrowLeft: i - 1,
      ArrowDown: i - 1,
      Home: 0,
      End: starts.length - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    if (starts[next] !== undefined) setHeld({ day: day.id, start: starts[next] });
  };

  const at = (min: number) => `${((min - from) / span) * 100}%`;
  const hours = Array.from({ length: Math.floor(span / 60) + 1 }, (_, i) => from + i * 60);

  return (
    <AnswerCard
      className={className}
      label="Pick a time"
      done={answer !== null}
      summary={summary ? summary(slot) : `${day.full}, ${clock(slot.start)}`}
      detail={undefined}
      onChange={
        locked
          ? undefined
          : () => {
              setHeld(slot);
              setAnswer(null);
            }
      }
    >
      <AnswerHead
        ready={ready}
        action="planning"
        doing={doing}
        note={none ? "Please try the next week." : day.full}
        className="pb-5 [&>div:first-child]:min-h-[3.75rem]"
      >
        {none ? (
          "These days are fully booked."
        ) : (
          <span className="flex flex-wrap items-end gap-x-2.5 gap-y-1 font-sans">
            <span className="flex items-end gap-1.5">
              <AnimatedNumber value={slot.start} format={digits} className="text-5xl sm:text-6xl" />
              <span className="pb-1 text-lg leading-none">{half(slot.start)}</span>
            </span>
            <span className="flex items-end gap-1.5 pb-1 text-lg leading-none text-fg-tertiary">
              <span className="leading-none">to</span>
              <AnimatedNumber value={slot.start + length} format={clock} />
            </span>
          </span>
        )}
      </AnswerHead>

      {range && (
        <div className="mb-2 flex items-center justify-between pl-3">
          <span className="text-sm font-medium text-fg">{range}</span>
          <span className="flex gap-1">
            <WeekButton label="Earlier days" d={icons.chevronLeft} onClick={onEarlier} />
            <WeekButton label="Later days" d={icons.chevronRight} onClick={onLater} />
          </span>
        </div>
      )}

      <div
        role="radiogroup"
        aria-label="Day"
        className="grid gap-1"
        style={{ gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))` }}
      >
        {days.map((d, i) => {
          const on = d.id === day.id && !none;
          const full = free[d.id].length === 0;
          return (
            <button
              key={d.id}
              type="button"
              role="radio"
              aria-checked={on}
              aria-label={full ? `${d.full}, no free time` : d.full}
              disabled={!ready || full}
              onClick={() => setHeld({ day: d.id, start: nearest(free[d.id], slot.start) })}
              className={cn(
                "press transition-ui min-w-0 rounded-control py-2.5 text-center outline-none focus-visible:ring-2 focus-visible:ring-primary",
                on && ready
                  ? "bg-chip-hover text-fg"
                  : "text-fg-tertiary enabled:hover:bg-fill enabled:hover:text-fg",
                full && ready && "line-through opacity-40",
              )}
            >
              <AnswerSlot ready={ready} index={i + 1} bar="50%" className="justify-items-center">
                <span className="block text-xs">{d.weekday}</span>
                <span className="block text-md font-medium tabular-nums">{d.date}</span>
              </AnswerSlot>
            </button>
          );
        })}
      </div>

      <div
        ref={track}
        className={cn(
          "relative mt-3 h-14 touch-none select-none overflow-hidden rounded-control bg-well",
          ready && "cursor-grab active:cursor-grabbing",
        )}
        onPointerDown={(e) => {
          holdPointer(e);
          drag(e);
        }}
        onPointerMove={(e) => e.buttons > 0 && drag(e)}
      >
        {day.busy.map(([a, b], i) => (
          <motion.span
            key={`${day.id}-${a}`}
            className="absolute inset-y-1 grid place-items-center overflow-hidden rounded-item bg-fill-strong text-2xs text-fg-tertiary"
            style={{
              left: `calc(${at(a)} + 2px)`,
              width: `calc(${((b - a) / span) * 100}% - 4px)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: ready ? 1 : 0 }}
            transition={{ ...m.tween("base"), delay: ready ? m.stagger(i) : 0 }}
          >
            {b - a >= 60 && "Busy"}
          </motion.span>
        ))}
        <motion.div
          role="slider"
          tabIndex={ready && !none ? 0 : -1}
          aria-label="Start time"
          aria-hidden={none}
          aria-valuemin={from}
          aria-valuemax={to - length}
          aria-valuenow={slot.start}
          aria-valuetext={`${clock(slot.start)} to ${clock(slot.start + length)}`}
          onKeyDown={onKey}
          className="absolute inset-y-1 left-0 px-0.5 outline-none [&:focus-visible>span]:ring-2 [&:focus-visible>span]:ring-inset [&:focus-visible>span]:ring-line-strong"
          style={{ width: `${(length / span) * 100}%` }}
          initial={false}
          animate={{
            x: `${((slot.start - from) / length) * 100}%`,
            opacity: ready && !none ? 1 : 0,
          }}
          transition={m.reduce ? { duration: 0 } : m.spring("micro")}
        >
          <span className="flex h-full items-center justify-center gap-[3px] rounded-item bg-btn-solid text-btn-solid-fg">
            <span className="h-3.5 w-[1.5px] rounded-full bg-current opacity-40" />
            <span className="h-3.5 w-[1.5px] rounded-full bg-current opacity-40" />
          </span>
        </motion.div>
      </div>
      <div aria-hidden className="relative mt-2 h-4 text-xs tabular-nums text-fg-tertiary">
        {hours.map((h, i) => {
          const last = i === hours.length - 1;
          return (
            <span
              key={h}
              className={cn("absolute", i === 0 ? "left-1" : last ? "right-1" : "-translate-x-1/2")}
              style={i && !last ? { left: at(h) } : undefined}
            >
              {((h / 60 + 11) % 12) + 1}
              {(i === 0 || last) && <span className="ml-0.5 hidden @sm:inline">{half(h)}</span>}
            </span>
          );
        })}
      </div>

      <AnswerFoot ready={ready} note={<span className="block text-sm">{note}</span>}>
        <AnswerButton primary disabled={!ready || none} onClick={() => setAnswer(slot)}>
          {action}
        </AnswerButton>
      </AnswerFoot>
    </AnswerCard>
  );
}

function WeekButton({ label, d, onClick }: { label: string; d: string; onClick?: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={!onClick}
      onClick={onClick}
      className="press transition-ui grid size-11 place-items-center rounded-full bg-chip text-fg outline-none hover:bg-chip-hover focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-(--disabled-opacity)"
    >
      <AnswerIcon d={d} />
    </button>
  );
}
