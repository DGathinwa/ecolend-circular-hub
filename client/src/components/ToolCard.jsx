// client/src/components/ToolCard.jsx
import { Link } from 'react-router-dom';
import { useProjectKit } from '../context/ProjectKitContext';

export default function ToolCard({ tool }) {
  const { kit, dispatch } = useProjectKit();
  const isAvailable = tool.availableUnits > 0;
  const inKit = kit.some((t) => t.id === tool.id);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
            {tool.category?.name || 'General'}
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${isAvailable ? 'bg-teal-50 text-teal-700' : 'bg-rose-50 text-rose-700'}`}>
            {isAvailable ? `${tool.availableUnits}/${tool.totalUnits} ready` : 'Checked out'}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 line-clamp-2">{tool.name}</h3>
        <p className="mt-1 text-xs font-medium text-slate-500">
          {tool.brand} &bull; Saves ~{tool.co2SavedKg} kg CO&#8322;
          {tool.avgRating ? ` • ★ ${tool.avgRating} (${tool.reviewCount})` : ''}
        </p>
        <p className="mt-2.5 text-sm text-slate-600 line-clamp-2">{tool.description}</p>
      </div>

      <div className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-3">
        <Link
          to={`/tools/${tool.id}`}
          className="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-3.5 py-2 text-sm font-medium text-white hover:bg-emerald-700"
        >
          Inspect &amp; Reviews
        </Link>
        <button
          type="button"
          onClick={() =>
            dispatch({ type: inKit ? 'REMOVE_TOOL' : 'ADD_TOOL', payload: inKit ? tool.id : tool })
          }
          className={`inline-flex w-full items-center justify-center rounded-lg border px-3.5 py-2 text-xs font-semibold ${
            inKit
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          {inKit ? 'In Project Kit (Remove)' : '+ Add to Project Kit'}
        </button>
      </div>
    </article>
  );
}