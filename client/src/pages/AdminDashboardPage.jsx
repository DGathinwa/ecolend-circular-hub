// client/src/pages/AdminDashboardPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function AdminDashboardPage() {
  const { token } = useAuth();
  const [loans, setLoans] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newTool, setNewTool] = useState({ name: '', brand: '', serialCode: '', description: '', co2SavedKg: '12', totalUnits: '1', categoryId: '' });

  const headers = { Authorization: `Bearer ${token}` };

  const loadAll = () => {
    axios.get(`${API_URL}/admin/loan-requests`, { headers }).then((r) => setLoans(r.data || [])).catch(() => {});
    axios.get(`${API_URL}/admin/reservations`, { headers }).then((r) => setReservations(r.data || [])).catch(() => {});
    axios.get(`${API_URL}/categories`).then((r) => setCategories(r.data || [])).catch(() => {});
  };

  useEffect(() => { loadAll(); }, [token]);

  const updateLoan = async (id, status) => {
    await axios.patch(`${API_URL}/admin/loan-requests/${id}`, { status }, { headers });
    loadAll();
  };

  const cancelReservation = async (id) => {
    await axios.patch(`${API_URL}/admin/reservations/${id}/cancel`, {}, { headers });
    loadAll();
  };

  const createTool = async (e) => {
    e.preventDefault();
    await axios.post(
      `${API_URL}/tools`,
      {
        ...newTool,
        co2SavedKg: Number(newTool.co2SavedKg),
        totalUnits: Number(newTool.totalUnits),
        categoryId: Number(newTool.categoryId),
      },
      { headers }
    );
    setNewTool({ name: '', brand: '', serialCode: '', description: '', co2SavedKg: '12', totalUnits: '1', categoryId: '' });
    loadAll();
  };

  return (
    <section className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Steward Admin Portal</h1>

      <form onSubmit={createTool} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
        <h2 className="font-bold text-slate-900">Add New Repair Tool to Catalog</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <input required placeholder="Tool Name" value={newTool.name} onChange={(e) => setNewTool({ ...newTool, name: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input required placeholder="Brand" value={newTool.brand} onChange={(e) => setNewTool({ ...newTool, brand: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input required placeholder="Serial Code (e.g. ECO-99)" value={newTool.serialCode} onChange={(e) => setNewTool({ ...newTool, serialCode: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select required value={newTool.categoryId} onChange={(e) => setNewTool({ ...newTool, categoryId: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm">
            <option value="">Select Category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <input type="number" step="0.1" required placeholder="CO2 Saved (kg)" value={newTool.co2SavedKg} onChange={(e) => setNewTool({ ...newTool, co2SavedKg: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          <input type="number" min="1" required placeholder="Units" value={newTool.totalUnits} onChange={(e) => setNewTool({ ...newTool, totalUnits: e.target.value })} className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <input required placeholder="Description & repair applications" value={newTool.description} onChange={(e) => setNewTool({ ...newTool, description: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        <button type="submit" className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700">Add Tool</button>
      </form>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-bold text-slate-900">Tool Loan Requests</h2>
        <div className="mt-3 divide-y divide-slate-100 text-sm">
          {loans.map((loan) => (
            <div key={loan.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-semibold">{loan.toolName} &mdash; {loan.user?.name}</p>
                <p className="text-xs text-slate-500">Status: {loan.status} &bull; Late Fee: ${Number(loan.lateFee || 0).toFixed(2)}</p>
              </div>
              <div className="flex gap-2">
                {loan.status === 'REQUESTED' && (
                  <button type="button" onClick={() => updateLoan(loan.id, 'APPROVED')} className="rounded bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white">Approve</button>
                )}
                {loan.status === 'APPROVED' && (
                  <button type="button" onClick={() => updateLoan(loan.id, 'RETURNED')} className="rounded bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">Mark Returned</button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-bold text-slate-900">Makerspace Reservations</h2>
        <div className="mt-3 divide-y divide-slate-100 text-sm">
          {reservations.map((r) => (
            <div key={r.id} className="flex items-center justify-between py-3">
              <span>{r.workstation?.name} &bull; {r.date} ({r.startTime}–{r.endTime}) &mdash; {r.user?.name} [{r.status}]</span>
              {r.status === 'CONFIRMED' && (
                <button type="button" onClick={() => cancelReservation(r.id)} className="rounded bg-rose-100 px-2.5 py-1 text-xs font-semibold text-rose-700">Cancel</button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}