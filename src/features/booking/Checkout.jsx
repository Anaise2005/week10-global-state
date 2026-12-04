import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectBooking, travellerDetailsEntered, reviewEdited, checkoutReset, bookingSubmitted } from "./bookingSlice";
import { selectActivityCount } from "../itinerary/itinerarySlice";
import { selectSpent } from "../budget/budgetSlice";
import { selectCurrency, formatMoney } from "../preferences/preferencesSlice";
export default function Checkout() {
  const dispatch = useDispatch();
  const b = useSelector(selectBooking), count = useSelector(selectActivityCount);
  const spent = useSelector(selectSpent), cur = useSelector(selectCurrency);
  const [name, setName] = useState(b.traveller.name), [email, setEmail] = useState(b.traveller.email);
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Checkout</h2>
      <p aria-live="polite" role="status" className="text-sm">Status: {b.status}</p>
      {b.step === "details" && (
        <form onSubmit={(e) => { e.preventDefault(); dispatch(travellerDetailsEntered({ name, email })); }} className="space-y-2">
          <label className="block text-sm">Full name<input required className="block w-full border rounded px-2 py-1 dark:bg-slate-800" value={name} onChange={(e) => setName(e.target.value)} /></label>
          <label className="block text-sm">Email<input required type="email" className="block w-full border rounded px-2 py-1 dark:bg-slate-800" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          <button disabled={count === 0} className="bg-emerald-600 text-white rounded px-3 py-1 disabled:opacity-50">Review</button>
          {count === 0 && <p className="text-sm">Add activities first.</p>}
        </form>
      )}
      {b.step === "review" && (
        <div className="space-y-2">
          <p>{b.traveller.name} ({b.traveller.email}) — {count} activities, {formatMoney(spent, cur)}</p>
          <button onClick={() => dispatch(reviewEdited())} className="border rounded px-3 py-1 mr-2">Back</button>
          <button disabled={b.status === "submitting"} onClick={() => dispatch(bookingSubmitted())} className="bg-emerald-600 text-white rounded px-3 py-1 disabled:opacity-50">
            {b.status === "failed" ? "Retry" : "Confirm booking"}
          </button>
          {b.status === "failed" && <p role="alert" className="text-red-700">{b.error}</p>}
        </div>
      )}
      {b.step === "confirm" && (
        <div role="alert" className="space-y-2"><p className="text-emerald-700 font-semibold">Booked! Reference: {b.reference}</p>
          <button onClick={() => dispatch(checkoutReset())} className="border rounded px-3 py-1">New trip</button></div>
      )}
    </div>
  );
}
