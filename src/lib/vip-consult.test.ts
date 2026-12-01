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

  it("step 3 asks for the two choices instead of five yes/no questions", () => {
    const e = validateVipStep(3, emptyVipForm());
    expect(Object.keys(e).sort()).toEqual(["monthly_payment_ok", "programme_length", "start_period", "visit_frequency"]);
  });
});
