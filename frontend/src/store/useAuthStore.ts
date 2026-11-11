import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  organizationId: number;
  employeeId?: number | null;
  permissions: string[];
}

export interface AuthState {
  user : User | null;
  accessToken : string | null; // stored in memory only, not persisted to localStorage or cookies
  isInitializing: boolean;

  setSession : (user: User, accessToken: string) => void;
  setAccessToken : (accessToken: string) => void;
  clearSession : () => void;
  setInitialized: () => void; 
  // isInitializing prevents premature authentication decisions (like redirecting to login)
  //   while the application is checking or restoring the user's session.
  hasPermission : (permission: string) => boolean;
}

export const useAuthStore = create<AuthState>()(
  //The purpose of Zustand's persist function is to save selected store data in browser storage and restore it when the application starts again.
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,          // Memory only
      isInitializing: true,       // Starts true on browser refresh
      setSession: (user, accessToken) =>
        set({ user, accessToken, isInitializing: false }),
      setAccessToken: (accessToken) =>
        set({ accessToken, isInitializing: false }),
      clearSession: () =>
        set({ user: null, accessToken: null, isInitializing: false }),
      setInitialized: () =>
        set({ isInitializing: false }),
      hasPermission: (permission: string) =>
        get().user?.permissions.includes(permission) ?? false,
    }),
    {
      name: 'hrms-user-profile',
      partialize: (state) => ({ user: state.user }),
    //   partialize allows you to choose which properties should be saved.
    }
  )
);
// The persist middleware is used to save the user data in localStorage under the key 'hrms-user-profile' 
// and restore it when the application is reloaded. The accessToken is not persisted for security reasons,
// and is only stored in memory, whenever the user logs in or refreshes the page, the accessToken will be 
// lost and the frontend will send a request to refresh the accessToken.