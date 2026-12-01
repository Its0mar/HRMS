import { useEffect, useRef } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { refreshAccessToken } from "../lib/apiClient";

// AuthInitializer is a component responsible for restoring the user's authentication session when the application starts or the page is refreshed (F5).
export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const isInitializing = useAuthStore((state) => state.isInitializing);
  const clearSession = useAuthStore((state) => state.clearSession);
  const hasAttemptedRefresh = useRef(false);

  useEffect(() => {
    // Prevent React StrictMode's double-effect from firing two concurrent
    // refresh requests and triggering refresh-token rotation revocation.
    if (hasAttemptedRefresh.current) return;
    hasAttemptedRefresh.current = true;

    refreshAccessToken().catch(() => {
      // No valid cookie or expired -> Clear memory state
      clearSession();
    });
  }, [clearSession]);

  if (isInitializing) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-slate-950 text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          <p className="text-sm text-slate-400">Restoring session...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
