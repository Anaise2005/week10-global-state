import { useSelector, useDispatch } from "react-redux";
import { selectDays, selectActivitiesForDay, dayAdded, activityRemoved, activityMovedToDay, dayReordered, activityNoted } from "./itinerarySlice";
import { selectCurrency, formatMoney } from "../preferences/preferencesSlice";

function Day({ dayId, days }) {
  const dispatch = useDispatch();
  const acts = useSelector((s) => selectActivitiesForDay(s, dayId));
  const currency = useSelector(selectCurrency);
  return (
    <section className="border rounded p-2">
      <h3 className="font-semibold">{dayId.replace("day-", "Day ")}</h3>
      {acts.length === 0 && <p className="text-sm text-slate-500">Nothing planned.</p>}
      <ul className="space-y-2">
        {acts.map((a, i) => (
          <li key={a.id} className="text-sm border-t pt-2">
            <div className="flex justify-between"><span>{a.name}</span><span>{formatMoney(a.cost, currency)}</span></div>
            <div className="flex flex-wrap gap-1 my-1">
              <button aria-label={`Move ${a.name} up`} disabled={i === 0} onClick={() => dispatch(dayReordered({ id: a.id, direction: "up" }))} className="border rounded px-2">↑</button>
              <button aria-label={`Move ${a.name} down`} disabled={i === acts.length - 1} onClick={() => dispatch(dayReordered({ id: a.id, direction: "down" }))} className="border rounded px-2">↓</button>
              <label className="sr-only" htmlFor={`mv-${a.id}`}>Move {a.name} to day</label>
              <select id={`mv-${a.id}`} value={dayId} onChange={(e) => dispatch(activityMovedToDay({ id: a.id, dayId: e.target.value }))} className="border rounded dark:bg-slate-800">
                {days.map((d) => <option key={d} value={d}>{d.replace("day-", "Day ")}</option>)}
              </select>
              <button aria-label={`Remove ${a.name}`} onClick={() => dispatch(activityRemoved(a.id))} className="border rounded px-2 text-red-700">✕</button>
            </div>
            <label className="block">Note<input className="block w-full border rounded px-1 dark:bg-slate-800" value={a.note} onChange={(e) => dispatch(activityNoted({ id: a.id, note: e.target.value }))} /></label>
          </li>
        ))}
      </ul>
    </section>
  );
}
export default function Itinerary() {
  const days = useSelector(selectDays);
  const dispatch = useDispatch();
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Itinerary</h2>
      {days.map((d) => <Day key={d} dayId={d} days={days} />)}
      <button onClick={() => dispatch(dayAdded())} className="border rounded px-3 py-1">+ Add day</button>
    </div>
  );
}
