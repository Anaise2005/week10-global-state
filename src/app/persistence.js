const KEY = "rwanda-trips-v1";
export function loadState() {
  try { const raw = localStorage.getItem(KEY); return raw ? JSON.parse(raw) : undefined; } catch { return undefined; }
}
export function throttle(fn, ms) {
  let last = 0, timer;
  return (...a) => {
    const now = Date.now();
    clearTimeout(timer);
    if (now - last >= ms) { last = now; fn(...a); } else timer = setTimeout(() => { last = Date.now(); fn(...a); }, ms - (now - last));
  };
}
export const saveState = throttle((state) => {
  try {
    const { itinerary, budget, preferences } = state; // booking + auth are NOT persisted
    localStorage.setItem(KEY, JSON.stringify({ itinerary, budget, preferences }));
  } catch { /* ignore quota errors */ }
}, 1000);
