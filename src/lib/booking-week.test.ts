import { describe, expect, it } from "vitest";
import { availableSlots } from "./booking-slots";
import {
  busyMinutes,
  cardDays,
  DEFAULT_HOURS,
  firstFree,
  hhmmOf,
  openDaysOf,
  shiftWeek,
  slotText,
  weekIsBookable,
  weekOf,
  weekRange,
} from "./booking-week";

const now = Date.parse("2026-12-26T06:00:00-04:00"); // Saturday, before opening
const week = weekOf("2026-12-29");

describe("booking card weeks", () => {
  it("shows the salon's open days, Tuesday to Saturday", () => {
    expect(week).toBe("2026-12-27");
    const days = openDaysOf(week, DEFAULT_HOURS);
    expect(days).toEqual(["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02"]);
    expect(weekRange(days)).toBe("29 Dec to 2 Jan");
  });

  it("stops at past weeks and at the API's 120 day limit", () => {
    expect(weekIsBookable(weekOf("2026-12-26"), DEFAULT_HOURS, now)).toBe(true);
    expect(weekIsBookable(shiftWeek(week, -2), DEFAULT_HOURS, now)).toBe(false);
    expect(weekIsBookable(shiftWeek(week, 16), DEFAULT_HOURS, now)).toBe(true);
    expect(weekIsBookable(shiftWeek(week, 18), DEFAULT_HOURS, now)).toBe(false);
  });

  it("puts appointments on the track in salon time and joins the ones that touch", () => {
    const busy = [
      { starts_at: "2026-12-29T15:00:00Z", ends_at: "2026-12-29T16:00:00Z" },
      { starts_at: "2026-12-29T16:00:00Z", ends_at: "2026-12-29T16:45:00Z" },
      { starts_at: "2026-12-29T12:00:00Z", ends_at: "2026-12-29T14:30:00Z" },
    ];
    expect(busyMinutes("2026-12-29", busy, DEFAULT_HOURS)).toEqual([
      [600, 630],
      [660, 765],
    ]);
  });

  it("offers exactly the times the slot rules allow", () => {
    const busy = [{ starts_at: "2026-12-29T15:00:00Z", ends_at: "2026-12-29T16:15:00Z" }];
    for (const at of [now, Date.parse("2026-12-29T11:10:00-04:00")])
      for (const durationMin of [45, 60, 90]) {
        const [day] = cardDays({
          dates: ["2026-12-29"],
          busy: { "2026-12-29": busy },
          hours: DEFAULT_HOURS,
          now: at,
        });
        const card: string[] = [];
        for (let t = 600; t + durationMin <= 960; t += 30)
          if (!day.busy.some(([a, b]) => t < b && t + durationMin > a)) card.push(hhmmOf(t));
        expect(card).toEqual(availableSlots({ date: "2026-12-29", durationMin, busy, now: at }));
      }
  });

  it("treats past, closed and unreadable days as full", () => {
    const days = cardDays({
      dates: ["2026-12-25", "2026-12-29", "2026-12-30"],
      busy: { "2026-12-25": [], "2026-12-29": null, "2026-12-30": [] },
      hours: DEFAULT_HOURS,
      now,
    });
    expect(days.map((d) => d.busy)).toEqual([[[600, 960]], [[600, 960]], []]);
    expect(firstFree(days, 60, DEFAULT_HOURS)).toEqual({ day: "2026-12-30", start: 600 });
    expect(slotText({ day: "2026-12-30", start: 780 })).toBe("Wednesday 30 December, 1:00 PM");
  });
});
