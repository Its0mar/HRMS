import { Link } from "react-router-dom";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export function ForbiddenPage() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-8 text-center shadow-2xl backdrop-blur-xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
          <ShieldAlert className="h-6 w-6" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-wider text-red-400">
          403 Forbidden
        </p>
        <h1 className="mt-1 text-xl font-bold text-white">Access Denied</h1>
        <p className="mt-2 text-xs text-slate-400">
          You do not have permission to view this page. Contact your
          organization administrator if you think this is a mistake.
        </p>

        <Link
          to="/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}