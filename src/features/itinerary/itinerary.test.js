import { describe, it, expect } from "vitest";
import reducer, { activityAdded, activityRemoved, dayReordered, activityMovedToDay, initialState, selectActivitiesForDay } from "./itinerarySlice";
import { sessionEnded } from "../../app/sessionActions";

const add = (s, name, cost = 100, dayId = "day-1") => reducer(s, activityAdded({ dayId, destinationId: "x", name, cost }));
describe("itinerary reducer", () => {
  it("adds an activity with a generated id", () => {
    const s = add(initialState, "A");
    expect(s.activities).toHaveLength(1);
    expect(s.activities[0].id).toBeTruthy();
  });
  it("does not mutate previous state", () => {
    const before = add(initialState, "A");
    const snapshot = JSON.stringify(before);
    reducer(before, activityAdded({ dayId: "day-1", destinationId: "x", name: "B", cost: 1 }));
    reducer(before, activityRemoved(before.activities[0].id));
    expect(JSON.stringify(before)).toBe(snapshot);
  });
  it("reorders within a day", () => {
    let s = add(add(initialState, "A"), "B");
    s = reducer(s, dayReordered({ id: s.activities[1].id, direction: "up" }));
    expect(selectActivitiesForDay({ itinerary: s }, "day-1").map((a) => a.name)).toEqual(["B", "A"]);
  });
  it("moves to another day", () => {
    let s = add(initialState, "A");
    s = reducer(s, activityMovedToDay({ id: s.activities[0].id, dayId: "day-2" }));
    expect(s.activities[0].dayId).toBe("day-2");
  });
  it("removes an activity", () => {
    let s = add(initialState, "A");
    s = reducer(s, activityRemoved(s.activities[0].id));
    expect(s.activities).toHaveLength(0);
  });
  it("resets on session ended", () => {
    expect(reducer(add(initialState, "A"), sessionEnded())).toEqual(initialState);
  });
});
