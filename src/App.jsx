import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAuth } from "./context/AuthContext";
import { selectTheme, selectCurrency, themeToggled, currencyChanged } from "./features/preferences/preferencesSlice";
import Destinations from "./features/destinations/Destinations";
import Itinerary from "./features/itinerary/Itinerary";
import BudgetPanel from "./features/budget/BudgetPanel";
import Checkout from "./features/booking/Checkout";

function Login() {
  const { login } = useAuth();
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  return (
    <form className="flex flex-wrap gap-2 items-end" onSubmit={(e) => { e.preventDefault(); if (name && email) login(name, email); }}>
      <label className="text-sm">Name<input className="block border rounded px-2 py-1 dark:bg-slate-800" value={name} onChange={(e) => setName(e.target.value)} /></label>
      <label className="text-sm">Email<input type="email" className="block border rounded px-2 py-1 dark:bg-slate-800" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      <button className="bg-emerald-600 text-white rounded px-3 py-1">Log in</button>
    </form>
  );
}

export default function App() {
  const theme = useSelector(selectTheme);
  const currency = useSelector(selectCurrency);
  const dispatch = useDispatch();
  const { user, logout } = useAuth();
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); }, [theme]);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <header className="p-4 border-b flex flex-wrap gap-3 items-center justify-between">
        <h1 className="text-xl font-bold">Rwanda Explorer Trips</h1>
        <div className="flex flex-wrap gap-2 items-center">
          <button onClick={() => dispatch(themeToggled())} className="border rounded px-2 py-1">Theme: {theme}</button>
          <label className="text-sm">Currency
            <select className="ml-1 border rounded dark:bg-slate-800" value={currency} onChange={(e) => dispatch(currencyChanged(e.target.value))}>
              <option>RWF</option><option>USD</option>
            </select>
          </label>
          {user ? (<><span>Hi, {user.name}</span><button onClick={logout} className="border rounded px-2 py-1">Log out</button></>) : <Login />}
        </div>
      </header>
      <main className="p-4 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2"><Destinations /></section>
        <aside className="space-y-6"><BudgetPanel /><Itinerary /><Checkout /></aside>
      </main>
    </div>
  );
}
