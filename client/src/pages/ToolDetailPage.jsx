// client/src/pages/ToolDetailPage.jsx
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useProjectKit } from '../context/ProjectKitContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ToolDetailPage() {
  const { id } = useParams();
  const { token, isAuthenticated } = useAuth();
  const { kit, dispatch } = useProjectKit();
  const [tool, setTool] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');

  const loadTool = () => {
    axios.get(`${API_URL}/tools/${id}`).then((res) => setTool(res.data)).catch(() => {});
  };

  useEffect(() => { loadTool(); }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API_URL}/tools/${id}/reviews`,
        { rating: Number(rating), comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComment('');
      setReviewMsg('Review published!');
      loadTool();
    } catch {
      setReviewMsg('Could not submit review.');
    }
  };

  if (!tool) return <div className="p-8 text-center text-slate-500">Loading tool details...</div>;

  const inKit = kit.some((t) => t.id === tool.id);

  return (
    <div className="space-y-6">
      <Link to="/" className="text-sm font-medium text-emerald-700 hover:underline">&larr; Back to Tool Library</Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
            {tool.category?.name} &bull; {tool.serialCode}
          </span>
          <button
            type="button"
            onClick={() => dispatch({ type: inKit ? 'REMOVE_TOOL' : 'ADD_TOOL', payload: inKit ? tool.id : tool })}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {inKit ? 'Remove from Project Kit' : '+ Add to Project Kit'}
          </button>
        </div>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">{tool.name}</h1>
        <p className="mt-1 text-base text-slate-600">Manufactured by {tool.brand}</p>
        <p className="mt-4 text-slate-700">{tool.description}</p>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-emerald-50/70 p-4">
            <dt className="text-xs font-semibold uppercase text-emerald-800">CO&#8322; Offset / Use</dt>
            <dd className="mt-1 text-lg font-bold text-emerald-950">{tool.co2SavedKg} kg</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase text-slate-500">Available Units</dt>
            <dd className="mt-1 text-lg font-bold text-slate-900">{tool.availableUnits} / {tool.totalUnits}</dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-semibold uppercase text-slate-500">Community Reviews</dt>
            <dd className="mt-1 text-lg font-bold text-slate-900">{tool.reviews?.length || 0}</dd>
          </div>
        </dl>
      </article>

      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-6">
        <h2 className="text-xl font-bold text-slate-900">Maker Reviews &amp; Reliability Notes</h2>

        {isAuthenticated && (
          <form onSubmit={handleReviewSubmit} className="space-y-3 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium">Rating:</label>
              <select value={rating} onChange={(e) => setRating(e.target.value)} className="rounded border border-slate-300 bg-white px-2.5 py-1 text-sm">
                {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} ★</option>)}
              </select>
            </div>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share calibration tips or repair outcomes with this tool..."
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm"
              rows={2}
            />
            <button type="submit" className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700">
              Post Review
            </button>
            {reviewMsg && <p className="text-xs font-semibold text-emerald-700">{reviewMsg}</p>}
          </form>
        )}

        <div className="divide-y divide-slate-100">
          {(tool.reviews || []).map((rev) => (
            <div key={rev.id} className="py-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-900">{rev.user?.name}</span>
                <span className="font-bold text-amber-600">{'★'.repeat(rev.rating)}</span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{rev.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}