import { describe, it, expect } from "vitest";
import { emptyVipForm, frequencyToYesNo, programmeToYesNo, validateVipStep } from "./vip-consult";

describe("VIP single-choice questions keep the old yes/no answers", () => {
  it("maps visit frequency", () => {
    expect(frequencyToYesNo("Twice a week")).toEqual({ twice_weekly_ok: "yes", weekly_ok: "yes", biweekly_ok: "yes" });
    expect(frequencyToYesNo("Once a week")).toEqual({ twice_weekly_ok: "no", weekly_ok: "yes", biweekly_ok: "yes" });
    expect(frequencyToYesNo("Every two weeks")).toEqual({ twice_weekly_ok: "no", weekly_ok: "no", biweekly_ok: "yes" });
    expect(frequencyToYesNo("Not sure yet")).toEqual({ twice_weekly_ok: "", weekly_ok: "", biweekly_ok: "" });
  });

  it("maps programme length", () => {
    expect(programmeToYesNo("Three months")).toEqual({ open_three_months: "yes", open_six_months: "no" });
    expect(programmeToYesNo("Six months")).toEqual({ open_three_months: "no", open_six_months: "yes" });
    expect(programmeToYesNo("Either is fine")).toEqual({ open_three_months: "yes", open_six_months: "yes" });
  });

  it("asks only contact, goals, health and consents before the consultation", () => {
    const f = emptyVipForm();
    expect(Object.keys(validateVipStep(1, f)).sort()).toEqual(["email", "full_name", "phone", "preferred_contact", "preferred_date"]);
    expect(Object.keys(validateVipStep(2, f)).sort()).toEqual(["goals", "target_areas"]);
    expect(Object.keys(validateVipStep(3, f)).every((k) => k.startsWith("health_"))).toBe(true);
    expect(Object.keys(validateVipStep(4, f))).toHaveLength(5);
  });
});
