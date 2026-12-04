import { createSlice, createSelector, nanoid } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";
import { bookingSubmitted } from "../booking/bookingSlice";

export const initialState = { days: ["day-1"], activities: [] };

const inDay = (state, dayId) =>
  state.activities.filter((a) => a.dayId === dayId).sort((a, b) => a.order - b.order);
const renumber = (state, dayId) => inDay(state, dayId).forEach((a, i) => (a.order = i));

const slice = createSlice({
  name: "itinerary",
  initialState,
  reducers: {
    dayAdded(state) { state.days.push(`day-${state.days.length + 1}`); },
    activityAdded: {
      reducer(state, { payload }) {
        payload.order = state.activities.filter((a) => a.dayId === payload.dayId).length;
        state.activities.push(payload);
      },
      prepare({ dayId, destinationId, name, cost }) {
        return { payload: { id: nanoid(), dayId, destinationId, name, cost, note: "", order: 0, addedAt: Date.now() } };
      },
    },
    activityRemoved(state, { payload: id }) {
      const a = state.activities.find((x) => x.id === id);
      state.activities = state.activities.filter((x) => x.id !== id);
      if (a) renumber(state, a.dayId);
    },
    activityMovedToDay(state, { payload: { id, dayId } }) {
      const a = state.activities.find((x) => x.id === id);
      if (!a || a.dayId === dayId) return;
      const old = a.dayId;
      a.dayId = dayId;
      a.order = state.activities.filter((x) => x.dayId === dayId).length - 1;
      renumber(state, old);
    },
    dayReordered(state, { payload: { id, direction } }) {
      const a = state.activities.find((x) => x.id === id);
      if (!a) return;
      const list = inDay(state, a.dayId);
      const i = list.findIndex((x) => x.id === id);
      const j = direction === "up" ? i - 1 : i + 1;
      if (j < 0 || j >= list.length) return;
      const t = list[i].order; list[i].order = list[j].order; list[j].order = t;
    },
    activityNoted(state, { payload: { id, note } }) {
      const a = state.activities.find((x) => x.id === id);
      if (a) a.note = note;
    },
  },
  extraReducers: (b) => {
    b.addCase(sessionEnded, () => initialState);
    b.addCase(bookingSubmitted.fulfilled, () => initialState);
  },
});

export const { dayAdded, activityAdded, activityRemoved, activityMovedToDay, dayReordered, activityNoted } = slice.actions;
export default slice.reducer;

export const selectDays = (s) => s.itinerary.days;
export const selectActivities = (s) => s.itinerary.activities;
export const selectActivitiesForDay = createSelector(
  [selectActivities, (_s, dayId) => dayId],
  (acts, dayId) => (dayId ? acts.filter((a) => a.dayId === dayId).toSorted((a, b) => a.order - b.order) : [])
);
export const selectActivityCount = (s) => s.itinerary.activities.length;
