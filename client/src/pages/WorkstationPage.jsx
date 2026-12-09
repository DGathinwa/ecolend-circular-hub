// client/src/pages/WorkstationPage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function WorkstationPage() {
  const { token } = useAuth();
  const [workstations, setWorkstations] = useState([]);
  const [myReservations, setMyReservations] = useState([]);
  const [form, setForm] = useState({ workstationId: '', date: '', startTime: '', endTime: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const headers = { Authorization: `Bearer ${token}` };

  const load = () => {
    axios.get(`${API_URL}/workstations`).then((r) => setWorkstations(r.data || [])).catch(() => {});
    axios.get(`${API_URL}/reservations/my`, { headers }).then((r) => setMyReservations(r.data || [])).catch(() => {});
  };

  useEffect(() => { load(); }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    try {
      await axios.post(
        `${API_URL}/reservations`,
        { ...form, workstationId: Number(form.workstationId) },
        { headers }
      );
      setSuccess('Workstation bay reserved!');
      setForm({ workstationId: '', date: '', startTime: '', endTime: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Booking conflict detected.');
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6">
      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">Reserve a Makerspace Bay</h1>
        {error && <div className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700">{error}</div>}
        {success && <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{success}</div>}

        <select
          required
          value={form.workstationId}
          onChange={(e) => setForm({ ...form, workstationId: e.target.value })}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm"
        >
          <option value="">Select a workstation bay</option>
          {workstations.map((ws) => (
            <option key={ws.id} value={ws.id}>{ws.name} ({ws.capacity} seats)</option>
          ))}
        </select>
        <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input type="time" required value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
          <input type="time" required value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} className="rounded-lg border border-slate-300 px-3.5 py-2 text-sm" />
        </div>
        <button type="submit" className="w-full rounded-lg bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">
          Confirm Bay Reservation
        </button>
      </form>

      {myReservations.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-bold text-slate-900">My Bay Reservations</h2>
          <ul className="mt-3 divide-y divide-slate-100 text-sm">
            {myReservations.map((r) => (
              <li key={r.id} className="flex justify-between py-2">
                <span>{r.workstation?.name} &bull; {r.date} ({r.startTime}–{r.endTime})</span>
                <span className="font-semibold text-emerald-700">{r.status}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}