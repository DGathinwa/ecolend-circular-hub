// client/src/pages/HomePage.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';
import SdgImpactBanner from '../components/SdgImpactBanner';
import SearchBar from '../components/SearchBar';
import ToolGrid from '../components/ToolGrid';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState('');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');

  useEffect(() => {
    axios.get(`${API_URL}/categories`).then((res) => setCategories(res.data || [])).catch(() => {});
  }, []);

  return (
    <section className="space-y-6">
      <SdgImpactBanner />

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar onSearch={setSearch} />
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="">All Repair Categories</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
          >
            <option value="default">Sort: Latest</option>
            <option value="name">Sort: Name (A–Z)</option>
            <option value="impact">Sort: Highest CO&#8322; Impact</option>
          </select>
        </div>
      </div>

      <ToolGrid categoryId={categoryId} search={search} sortBy={sortBy} />
    </section>
  );
}