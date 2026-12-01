import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  ChevronDown,
  KeyRound,
  LogOut,
  Building,
  Loader2,
} from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";
import { ChangePasswordModal } from "../../features/auth/components/ChangePasswordModal";
import { useLogout } from "../../features/auth/hooks/useLogout";

interface AppHeaderProps {
  onOpenMobileMenu: () => void;
}

export function AppHeader({ onOpenMobileMenu }: AppHeaderProps) {
  const user = useAuthStore((state) => state.user);
  const { mutate: logout, isPending } = useLogout();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSignOut = () => {
    logout();
  };

  // Get user initials for avatar
  const initials =
    user?.firstName && user?.lastName
      ? `${user.firstName[0]}${user.lastName[0]}`.toUpperCase()
      : "U";

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 backdrop-blur-xl sm:px-6">
        {/* Left: Mobile hamburger & Organization Tag */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 sm:flex">
            <Building className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-medium text-slate-300">
              Organization #{user?.organizationId ?? "—"}
            </span>
          </div>
        </div>

        {/* Right: User Profile Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/50 p-1.5 pl-2.5 transition hover:border-slate-700 hover:bg-slate-800/60"
          >
            {/* Avatar Initials Bubble */}
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-xs font-bold text-white shadow-sm shadow-blue-500/30">
              {initials}
            </div>

            {/* User Name & Role */}
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold text-white">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-[10px] text-slate-400 truncate max-w-[140px]">
                {user?.email}
              </p>
            </div>

            <ChevronDown
              className={`h-4 w-4 text-slate-400 transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown Menu */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-2xl backdrop-blur-xl">
              {/* User Summary Header */}
              <div className="border-b border-slate-800 px-3 py-2.5">
                <p className="text-xs font-semibold text-white">
                  {user?.firstName} {user?.lastName}
                </p>
                <p className="text-[11px] text-slate-400 truncate">
                  {user?.email}
                </p>
                <span className="mt-1.5 inline-block rounded bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400">
                  Org #{user?.organizationId}
                </span>
              </div>

              {/* Menu Items */}
              <div className="mt-1 space-y-0.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setIsPasswordModalOpen(true);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
                >
                  <KeyRound className="h-4 w-4 text-blue-400" />
                  <span>Change Password</span>
                </button>

                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isPending}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LogOut className="h-4 w-4" />
                  )}
                  <span>{isPending ? "Signing out..." : "Sign Out"}</span>
                </button>
                
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Change Password Modal */}
      {isPasswordModalOpen && (
        <ChangePasswordModal onClose={() => setIsPasswordModalOpen(false)} />
      )}
    </>
  );
}
