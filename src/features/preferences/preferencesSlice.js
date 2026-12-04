import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
  name: "preferences",
  initialState: { theme: "light", currency: "RWF" },
  reducers: {
    themeToggled(s) { s.theme = s.theme === "light" ? "dark" : "light"; },
    currencyChanged(s, { payload }) { s.currency = payload; },
  },
});
export const { themeToggled, currencyChanged } = slice.actions;
export default slice.reducer;
export const selectTheme = (s) => s.preferences.theme;
export const selectCurrency = (s) => s.preferences.currency;
export const USD_RATE = 1 / 1300; // fixed demo rate
export const formatMoney = (rwf, currency) =>
  currency === "USD" ? `$${(rwf * USD_RATE).toFixed(2)}` : `${Math.round(rwf).toLocaleString()} RWF`;
