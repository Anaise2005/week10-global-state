import { describe, it, expect } from "vitest";
import budget, { budgetSet, selectSpent, selectRemaining, selectIsOverBudget, selectBudgetProgress } from "./budgetSlice";
const st = (total, costs) => ({ budget: { total }, itinerary: { activities: costs.map((cost) => ({ cost })) } });
describe("budget", () => {
  it("sets total, never negative", () => {
    expect(budget({ total: 1 }, budgetSet(500)).total).toBe(500);
    expect(budget({ total: 1 }, budgetSet(-5)).total).toBe(0);
  });
  it("derives spent and remaining", () => {
    expect(selectSpent(st(1000, [100, 200]))).toBe(300);
    expect(selectRemaining(st(1000, [100, 200]))).toBe(700);
  });
  it("over-budget selector flags overspend", () => {
    expect(selectIsOverBudget(st(100, [60, 60]))).toBe(true);
    expect(selectIsOverBudget(st(100, [60]))).toBe(false);
  });
  it("progress is capped at 100", () => {
    expect(selectBudgetProgress(st(100, [500]))).toBe(100);
  });
});
