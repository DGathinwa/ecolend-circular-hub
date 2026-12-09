// client/src/App.jsx
import { Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ProjectKitProvider } from './context/ProjectKitContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import ToolDetailPage from './pages/ToolDetailPage';
import ProjectKitPage from './pages/ProjectKitPage';
import WorkstationPage from './pages/WorkstationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  return (
    <AuthProvider>
      <ProjectKitProvider>
        <div className="min-h-screen bg-slate-50 text-slate-900">
          <Navbar />
          <main className="mx-auto max-w-6xl px-4 py-8">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/tools/:id" element={<ToolDetailPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/kit" element={<ProtectedRoute><ProjectKitPage /></ProtectedRoute>} />
              <Route path="/workstations" element={<ProtectedRoute><WorkstationPage /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><AdminDashboardPage /></ProtectedRoute>} />
            </Routes>
          </main>
        </div>
      </ProjectKitProvider>
    </AuthProvider>
  );
}