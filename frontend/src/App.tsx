import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { AuthInitializer } from './components/AuthInitializer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { useAuthStore } from './store/useAuthStore';
import { LoginPage } from './features/auth/pages/LoginPage';
import { RegisterPage } from './features/auth/pages/RegisterPage';
import { Header } from './features/common/components/Header';

// Simple temporary Dashboard to verify successful login
function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <Header/>
      <div className="mx-auto max-w-4xl rounded-xl border border-slate-800 bg-slate-900 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Welcome, {user?.firstName} {user?.lastName}!</h1>
            <p className="text-sm text-slate-400">{user?.email} • Organization ID: {user?.organizationId}</p>
          </div>
          <button
            onClick={clearSession}
            className="rounded-lg bg-red-600/20 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-600/30"
          >
            Sign Out
          </button>
        </div>

        <div className="mt-6">
          <h2 className="text-sm font-semibold text-slate-300">Your Assigned Permissions:</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {user?.permissions.map((perm) => (
              <span key={perm} className="rounded bg-slate-800 px-2.5 py-1 text-xs text-blue-400">
                {perm}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthInitializer>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthInitializer>
    </BrowserRouter>
  );
}

export default App;