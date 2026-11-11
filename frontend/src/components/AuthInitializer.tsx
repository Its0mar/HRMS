import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { apiClient } from "../lib/apiClient";

// AuthInitializer is a component responsible for restoring the user's authentication session when the application starts or the page is refreshed (F5).
export function AuthInitializer({children}: {children: React.ReactNode}) {
    const isInitializing = useAuthStore(state => state.isInitializing);
    const setAccessToken = useAuthStore(state => state.setAccessToken);
    const clearSession = useAuthStore(state => state.clearSession);

    useEffect(() => {
        apiClient.post<{accessToken: string}>("/auth/refresh")
        // Attempt silent refresh using the HttpOnly cookie
          .then((res) => {
            setAccessToken(res.data.accessToken);
          })
          .catch(() => {
            // No valid cookie or expired -> Clear memory state
            clearSession();
          });
    }, []);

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