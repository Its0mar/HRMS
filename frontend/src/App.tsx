import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { AuthInitializer } from "./components/AuthInitializer";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { PermissionRoute } from "./components/PermissionRoute";
import { useAuthStore } from "./store/useAuthStore";
import { LoginPage } from "./features/auth/pages/LoginPage";
import { RegisterPage } from "./features/auth/pages/RegisterPage";
import { ForbiddenPage } from "./features/auth/pages/ForbiddenPage";
import { PERMISSIONS } from "./features/auth/constants/permissions";
import { AppLayout } from "./layouts/AppLayout";

// Reusable page header placeholder for upcoming modules
function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">{title}</h1>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>

      <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-8 text-center">
        <div>
          <p className="text-sm font-medium text-slate-300">
            {title} Module Workspace
          </p>
          <p className="mt-1 text-xs text-slate-500">
            This module interface is ready to be implemented.
          </p>
        </div>
      </div>
    </div>
  );
}

// Simple Overview Page
function DashboardPage() {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          Welcome back, {user?.firstName} {user?.lastName}!
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Organization Tenant #{user?.organizationId} • {user?.email}
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 backdrop-blur-xl">
        <h2 className="text-sm font-semibold text-slate-300">
          Your Active Permissions ({user?.permissions.length ?? 0}):
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {user?.permissions.map((perm) => (
            <span
              key={perm}
              className="rounded-lg bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 text-xs font-mono text-blue-400"
            >
              {perm}
            </span>
          ))}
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
          {/* Public Routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes inside App Shell Layout */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/forbidden" element={<ForbiddenPage />} />
              <Route
                path="/departments"
                element={
                  <PermissionRoute permission={PERMISSIONS.DEPARTMENTS.VIEW}>
                    <PlaceholderPage
                      title="Departments"
                      description="Manage company departments, units, and manager assignments."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/positions"
                element={
                  <PermissionRoute permission={PERMISSIONS.POSITIONS.VIEW}>
                    <PlaceholderPage
                      title="Positions"
                      description="Manage job titles, department hierarchy, and job levels."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/employees"
                element={
                  <PermissionRoute permission={PERMISSIONS.EMPLOYEES.VIEW}>
                    <PlaceholderPage
                      title="Employees"
                      description="View organization roster, profiles, and employee records."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/attendance"
                element={
                  <PermissionRoute permission={PERMISSIONS.ATTENDANCE.VIEW}>
                    <PlaceholderPage
                      title="Attendance"
                      description="Clock-in records, shift tracking, and manager corrections."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/leaves"
                element={
                  <PermissionRoute permission={PERMISSIONS.LEAVE_REQUESTS.VIEW}>
                    <PlaceholderPage
                      title="Leaves"
                      description="Leave policies, requests review, and annual balances."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/work-schedules"
                element={
                  <PermissionRoute permission={PERMISSIONS.WORK_SCHEDULES.MANAGE}>
                    <PlaceholderPage
                      title="Work Schedules"
                      description="Standard working hours, shifts, and flexible arrangements."
                    />
                  </PermissionRoute>
                }
              />
              <Route
                path="/payroll"
                element={
                  <PlaceholderPage
                    title="Payroll"
                    description="Salary compensation configurations and monthly calculation runs."
                  />
                }
              />
              <Route
                path="/roles"
                element={
                  <PermissionRoute permission={PERMISSIONS.ROLES.VIEW}>
                    <PlaceholderPage
                      title="Roles & Access"
                      description="Role-based access control and system permission policies."
                    />
                  </PermissionRoute>
                }
              />
            </Route>
          </Route>

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </AuthInitializer>
    </BrowserRouter>
  );
}

export default App;
