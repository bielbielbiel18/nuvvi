import { describe, it, expect } from "vitest";
import { initial, validateStep, clean } from "./model";
describe("onboarding safeguards", () => {
  it("keeps adaptive answers only while relevant", () => {
    const form = {
      ...initial,
      primary_goal: "beber água",
      irregular: true,
      water_anchor: "na pausa",
      planning: "na véspera",
    };
    expect(clean(form)).toMatchObject({
      water_anchor: "na pausa",
      planning: "na véspera",
    });
    expect(
      clean({ ...form, irregular: false, primary_goal: "organizar refeições" }),
    ).toMatchObject({
      water_anchor: "sem preferência",
      planning: "sem preferência",
    });
  });
  it("blocks minors and refusal separately", () => {
    expect(validateStep(0, initial)).toContain("18 anos");
    expect(validateStep(0, { ...initial, adult: true })).toContain("aceite");
    expect(
      validateStep(0, { ...initial, adult: true, privacy_consent: true }),
    ).toBe("");
  });
  it("requires a primary goal, validates other and synthetic confirmation", () => {
    expect(validateStep(2, initial)).toContain("principal");
    expect(validateStep(2, { ...initial, primary_goal: "outro" })).toContain(
      "objetivo",
    );
    expect(validateStep(8, initial)).toContain("fictícios");
  });
  it("removes hidden activity and declined reminder preferences", () => {
    expect(
      clean({
        ...initial,
        exercise: false,
        activity: "corrida",
        activity_days: ["seg"],
        reminders: false,
        reminder_consent: true,
        reminder_types: ["água"],
        reminder_days: ["seg"],
      }),
    ).toMatchObject({
      activity: "",
      activity_days: [],
      reminder_consent: false,
      reminder_types: [],
      reminder_days: [],
    });
  });
  it("requires explicit reminder consent and real selections", () => {
    expect(validateStep(7, { ...initial, reminders: true })).not.toBe("");
    expect(
      validateStep(7, {
        ...initial,
        reminders: true,
        reminder_consent: true,
        reminder_days: ["seg"],
        reminder_types: ["água"],
      }),
    ).toBe("");
  });
  it("rejects invalid timezone and excludes duplicate primary goal", () => {
    expect(validateStep(1, { ...initial, timezone: "fake/zone" })).toContain(
      "válido",
    );
    expect(
      clean({
        ...initial,
        primary_goal: "beber água",
        secondary_goals: ["beber água", "organizar refeições"],
      }).secondary_goals,
    ).toEqual(["organizar refeições"]);
  });
});
