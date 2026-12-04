import { createSlice, createSelector } from "@reduxjs/toolkit";
import { sessionEnded } from "../../app/sessionActions";
import { selectActivities } from "../itinerary/itinerarySlice";

const initialState = { total: 2000000 };
const slice = createSlice({
  name: "budget",
  initialState,
  reducers: { budgetSet(state, { payload }) { state.total = Math.max(0, Number(payload) || 0); } },
  extraReducers: (b) => { b.addCase(sessionEnded, () => initialState); },
});
export const { budgetSet } = slice.actions;
export default slice.reducer;

export const selectBudgetTotal = (s) => s.budget.total;
export const selectSpent = createSelector([selectActivities], (a) => a.reduce((sum, x) => sum + x.cost, 0));
export const selectRemaining = createSelector([selectBudgetTotal, selectSpent], (t, s) => t - s);
export const selectIsOverBudget = createSelector([selectRemaining], (r) => r < 0);
export const selectBudgetProgress = createSelector([selectBudgetTotal, selectSpent], (t, s) =>
  t > 0 ? Math.min(100, Math.round((s / t) * 100)) : s > 0 ? 100 : 0
);
