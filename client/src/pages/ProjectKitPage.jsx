// client/src/pages/ProjectKitPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useProjectKit } from '../context/ProjectKitContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ProjectKitPage() {
  const { kit, dispatch } = useProjectKit();
  const { token } = useAuth();
  const [loans, setLoans] = useState([]);
  const [repairForm, setRepairForm] = useState({ itemRepaired: '', wasteDivertedKg: '4.5', co2SavedKg: '18.0', notes: '' });
  const [msg, setMsg] = useState('');

  const headers = { Authorization: `Bearer ${token}` };

  const loadLoans = () => {
    axios.get(`${API_URL}/loan-requests/my`, { headers }).then((res) => setLoans(res.data || [])).catch(() => {});
  };

  useEffect(() => { loadLoans(); }, [token]);

  const submitLoan = async (tool) => {
    try {
      await axios.post(`${API_URL}/loan-requests`, { toolId: tool.id }, { headers });
      dispatch({ type: 'REMOVE_TOOL', payload: tool.id });
      setMsg(`Requested loan for "${tool.name}".`);
      loadLoans();
    } catch (err) {
      setMsg(err.response?.data?.message || 'Loan request failed.');
    }
  };

  const submitRepairLog = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API_URL}/repairs`,
        {
          itemRepaired: repairForm.itemRepaired,
          wasteDivertedKg: Number(repairForm.wasteDivertedKg),
          co2SavedKg: Number(repairForm.co2SavedKg),
          notes: repairForm.notes,
        },
        { headers }
      );
      setRepairForm({ itemRepaired: '', wasteDivertedKg: '4.5', co2SavedKg: '18.0', notes: '' });
      setMsg('Verified repair logged to community SDG 12 impact tracker!');
    } catch {
      setMsg('Could not log repair.');
    }
  };

  return (
    <div className="space-y-8">
      {msg && <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">{msg}</div>}

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">My Repair Project Kit</h1>
          {kit.length > 0 && (
            <button type="button" onClick={() => dispatch({ type: 'CLEAR_KIT' })} className="text-xs font-semibold text-rose-600 hover:underline">
              Clear Kit
            </button>
          )}
        </div>

        {kit.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">No tools queued in your kit yet.</p>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {kit.map((tool) => (
              <div key={tool.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div>
                  <p className="font-semibold text-slate-900">{tool.name}</p>
                  <p className="text-xs text-slate-500">{tool.brand} &bull; Saves {tool.co2SavedKg} kg CO&#8322;</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => submitLoan(tool)} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700">
                    Request Tool Loan
                  </button>
                  <button type="button" onClick={() => dispatch({ type: 'REMOVE_TOOL', payload: tool.id })} className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Active &amp; Past Tool Loans</h2>
          <div className="mt-3 divide-y divide-slate-100 text-sm">
            {loans.map((loan) => (
              <div key={loan.id} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="font-semibold">{loan.toolName}</p>
                  <p className="text-xs text-slate-500">Late Fee: ${Number(loan.lateFee || 0).toFixed(2)}</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  {loan.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <form onSubmit={submitRepairLog} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Log a Completed Repair (SDG 12)</h2>
          <input
            required
            placeholder="Item repaired (e.g. Standing Desk Motor)"
            value={repairForm.itemRepaired}
            onChange={(e) => setRepairForm({ ...repairForm, itemRepaired: e.target.value })}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-2 gap-3">
            <input
              type="number"
              step="0.1"
              required
              placeholder="Waste diverted (kg)"
              value={repairForm.wasteDivertedKg}
              onChange={(e) => setRepairForm({ ...repairForm, wasteDivertedKg: e.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="number"
              step="0.1"
              required
              placeholder="CO2 saved (kg)"
              value={repairForm.co2SavedKg}
              onChange={(e) => setRepairForm({ ...repairForm, co2SavedKg: e.target.value })}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button type="submit" className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
            Record Verified Impact
          </button>
        </form>
      </div>
    </div>
  );
}