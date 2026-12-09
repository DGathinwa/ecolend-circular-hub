// client/src/components/SdgImpactBanner.jsx
import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export default function SdgImpactBanner() {
  const [impact, setImpact] = useState(null);

  useEffect(() => {
    axios.get(`${API_URL}/repairs/impact`).then((res) => setImpact(res.data)).catch(() => {});
  }, []);

  return (
    <div className="rounded-2xl bg-gradient-to-r from-emerald-800 to-teal-700 p-6 text-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-xs font-semibold tracking-wide">
            UN SDG 12 &amp; SDG 11 &bull; Circular Economy Telemetry
          </span>
          <h2 className="mt-2 text-2xl font-bold">Repair Together. Waste Nothing.</h2>
          <p className="mt-1 text-sm text-emerald-100">
            Borrow precision repair tools, reserve community makerspace workbenches, and log verified repairs to track real carbon savings.
          </p>
        </div>

        {impact && (
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="text-xl font-extrabold">{impact.totalCo2SavedKg} kg</div>
              <div className="text-xs text-emerald-100">CO&#8322; Avoided</div>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="text-xl font-extrabold">{impact.totalWasteDivertedKg} kg</div>
              <div className="text-xs text-emerald-100">E-Waste Diverted</div>
            </div>
            <div className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur-sm">
              <div className="text-xl font-extrabold">{impact.verifiedRepairsCount}</div>
              <div className="text-xs text-emerald-100">Verified Repairs</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}