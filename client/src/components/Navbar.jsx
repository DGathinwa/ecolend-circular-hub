// client/src/components/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useProjectKit } from '../context/ProjectKitContext';

export default function Navbar() {
  const { kit } = useProjectKit();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="border-b border-emerald-100 bg-white/95 backdrop-blur sticky top-0 z-20">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-emerald-700">
          <span className="rounded-lg bg-emerald-600 px-2 py-0.5 text-xs font-bold text-white">SDG 12</span>
          <span>EcoLend Hub</span>
        </Link>

        <nav className="flex flex-wrap items-center gap-5 text-sm font-medium text-slate-600">
          <Link to="/" className="hover:text-emerald-700">Tool Library</Link>
          <Link to="/kit" className="inline-flex items-center gap-1.5 hover:text-emerald-700">
            <span>Project Kit</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
              {kit.length}
            </span>
          </Link>
          <Link to="/workstations" className="hover:text-emerald-700">Makerspace Bays</Link>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className="font-semibold text-amber-700 hover:text-amber-800">
              Steward Admin
            </Link>
          )}

          {isAuthenticated ? (
            <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
              <span className="text-xs text-slate-500">{user?.name || user?.email}</span>
              <button
                type="button"
                onClick={() => { logout(); navigate('/login'); }}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                Log Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <Link to="/login" className="rounded-lg px-3 py-1.5 hover:bg-slate-100">Log In</Link>
              <Link to="/register" className="rounded-lg bg-emerald-600 px-3 py-1.5 text-white hover:bg-emerald-700">
                Join Hub
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}