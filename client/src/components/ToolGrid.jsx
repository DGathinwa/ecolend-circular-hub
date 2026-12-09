// client/src/components/ToolGrid.jsx
import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import ToolCard from './ToolCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function ToolGrid({ categoryId, search, sortBy }) {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    const params = {};
    if (categoryId) params.categoryId = categoryId;
    if (search) params.search = search;

    axios
      .get(`${API_URL}/tools`, { params })
      .then((res) => {
        if (active) setTools(Array.isArray(res.data) ? res.data : res.data.items || []);
      })
      .catch(() => {
        if (active) setError('Unable to reach EcoLend API. Ensure the backend server is running.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [categoryId, search]);

  const sorted = useMemo(() => {
    const copy = [...tools];
    if (sortBy === 'name') copy.sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'impact') copy.sort((a, b) => b.co2SavedKg - a.co2SavedKg);
    return copy;
  }, [tools, sortBy]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-60 animate-pulse rounded-xl border border-slate-200 bg-white p-5" />
        ))}
      </div>
    );
  }

  if (error) {
    return <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-rose-800">{error}</div>;
  }

  if (sorted.length === 0) {
    return <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-600">No matching tools found.</div>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {sorted.map((tool) => <ToolCard key={tool.id} tool={tool} />)}
    </div>
  );
}