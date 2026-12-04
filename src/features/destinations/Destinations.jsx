import { useState, memo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchDestinations } from "../../api/destinationsApi";
import { activityAdded } from "../itinerary/itinerarySlice";

const Card = memo(function Card({ d, onAdd }) {
  return (
    <li className="border rounded p-3 bg-white dark:bg-slate-800">
      <h3 className="font-semibold">{d.name} <span className="text-xs text-slate-500">({d.type}, {d.region})</span></h3>
      <ul className="mt-2 space-y-1">
        {d.activities.map((a) => (
          <li key={a.id} className="flex justify-between gap-2 text-sm">
            <span>{a.name} — {a.cost.toLocaleString()} RWF</span>
            <button className="text-emerald-700 underline" aria-label={`Add ${a.name} to Day 1`} onClick={() => onAdd(d, a)}>Add</button>
          </li>
        ))}
      </ul>
    </li>
  );
});

export default function Destinations() {
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [params, setParams] = useSearchParams();
  const type = params.get("type") ?? "all";
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ["destinations"], queryFn: fetchDestinations });
  const onAdd = (d, a) => dispatch(activityAdded({ dayId: "day-1", destinationId: d.id, name: a.name, cost: a.cost }));

  if (isPending) return <p role="status">Loading destinations…</p>;
  if (isError) return <p role="alert">Failed to load. <button className="underline" onClick={() => refetch()}>Retry</button></p>;
  const types = ["all", ...new Set(data.map((d) => d.type))];
  const shown = data.filter((d) => (type === "all" || d.type === type) && d.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-4">
        <label className="text-sm">Search<input className="block border rounded px-2 py-1 dark:bg-slate-800" value={search} onChange={(e) => setSearch(e.target.value)} /></label>
        <label className="text-sm">Type
          <select className="block border rounded px-2 py-1 dark:bg-slate-800" value={type} onChange={(e) => setParams(e.target.value === "all" ? {} : { type: e.target.value })}>
            {types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
      </div>
      {shown.length === 0 ? <p>No destinations match.</p> : (
        <ul className="grid gap-3 sm:grid-cols-2">{shown.map((d) => <Card key={d.id} d={d} onAdd={onAdd} />)}</ul>
      )}
    </div>
  );
}
