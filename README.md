# Rwanda Explorer Trips
Trip-planning app (Advanced Frontend Web Development, Week 10). **Author:** AKOGUTETA Laura Anaise
**Live:** _add link_ · **Video:** _add link_

## State plan
| State | Kind | Tool | Why |
|---|---|---|---|
| Destinations list | Server | React Query | Cached, loading/error states; never copied into a slice |
| Search text | Local | useState | Only the Destinations component needs it |
| Type filter | URL | useSearchParams | Shareable and survives refresh |
| Itinerary (days, activities, notes) | Global client | Redux `itinerary` slice | Used by itinerary, budget, checkout |
| Budget total | Global client | Redux `budget` slice | Spent/remaining are derived with createSelector, not stored |
| Checkout step/traveller/status | Global client | Redux `booking` slice + thunk | Status machine; reacts to itinerary |
| Theme, currency | Global client (UI) | Redux `preferences` slice | Persisted with the other slices and inspectable in DevTools |
| Logged-in user | Global client | Context (AuthProvider) | Rarely changes, not persisted; logout dispatches `session/ended` |

## Redux flow: add activity to day
Click "Add" → `dispatch(activityAdded({dayId,...}))` → `prepare` adds id/timestamp → itinerary reducer pushes activity → `selectActivitiesForDay` / `selectSpent` recompute → only subscribed components re-render → store subscription saves (throttled) to localStorage.

## Slices
- itinerary: dayAdded, activityAdded, activityRemoved, activityMovedToDay, dayReordered, activityNoted · selectors: selectDays, selectActivities, selectActivitiesForDay*, selectActivityCount
- budget: budgetSet · selectBudgetTotal, selectSpent*, selectRemaining*, selectIsOverBudget*, selectBudgetProgress*
- booking: travellerDetailsEntered, reviewEdited, checkoutReset, bookingSubmitted (thunk) · selectBooking
- preferences: themeToggled, currencyChanged · selectTheme, selectCurrency
(* = createSelector)

## Checkout state machine
idle → submitting (pending) → succeeded (fulfilled; itinerary cleared via extraReducers, reference shown) or failed (rejected; error + Retry).

## Context vs Redux: what I learned
_Write 5–8 sentences in your own words._

## Run
`npm install` · `npm run dev` · `npm test`

## Screenshots
_Add desktop, mobile, over budget, booking success/failure, Redux DevTools._
