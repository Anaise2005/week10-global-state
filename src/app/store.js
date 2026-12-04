import { configureStore } from "@reduxjs/toolkit";
import itinerary from "../features/itinerary/itinerarySlice";
import budget from "../features/budget/budgetSlice";
import booking from "../features/booking/bookingSlice";
import preferences from "../features/preferences/preferencesSlice";
import { loadState, saveState } from "./persistence";

export const makeStore = (preloadedState) =>
  configureStore({ reducer: { itinerary, budget, booking, preferences }, preloadedState });

export const store = makeStore(loadState());
store.subscribe(() => saveState(store.getState()));
