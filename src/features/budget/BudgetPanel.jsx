import { useSelector, useDispatch } from "react-redux";
import { selectBudgetTotal, selectSpent, selectRemaining, selectIsOverBudget, selectBudgetProgress, budgetSet } from "./budgetSlice";
import { selectCurrency, formatMoney } from "../preferences/preferencesSlice";
export default function BudgetPanel() {
  const dispatch = useDispatch();
  const total = useSelector(selectBudgetTotal), spent = useSelector(selectSpent), remaining = useSelector(selectRemaining);
  const over = useSelector(selectIsOverBudget), pct = useSelector(selectBudgetProgress), cur = useSelector(selectCurrency);
  return (
    <div className="space-y-2">
      <h2 className="text-lg font-semibold">Budget</h2>
      <label className="block text-sm">Total budget (RWF)
        <input type="number" min="0" className="block border rounded px-2 py-1 dark:bg-slate-800" value={total} onChange={(e) => dispatch(budgetSet(e.target.value))} />
      </label>
      <p>Spent: {formatMoney(spent, cur)} · Remaining: {formatMoney(remaining, cur)}</p>
      <div role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Budget used" className="h-3 bg-slate-200 rounded">
        <div className={`h-3 rounded ${over ? "bg-red-600" : "bg-emerald-600"}`} style={{ width: `${pct}%` }} />
      </div>
      {over && <p role="alert" className="text-red-700 font-medium">⚠ Over budget by {formatMoney(-remaining, cur)}</p>}
    </div>
  );
}
