import { NavLink } from "react-router-dom";
import { Layers, X } from "lucide-react";
import { useAuthStore } from "../../store/useAuthStore";
import { navigationSections } from "../config/navigation";

interface SidebarProps {
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ isMobileOpen = false, onCloseMobile }: SidebarProps) {
  const hasPermission = useAuthStore((state) => state.hasPermission);
  const user = useAuthStore((state) => state.user);

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-800 bg-slate-900/95 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand / Logo Header */}
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-lg shadow-blue-500/20">
              <Layers className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-white">HRMS</span>
              <span className="ml-1 text-[10px] font-semibold uppercase tracking-wider text-blue-400">
                Portal
              </span>
            </div>
          </div>

          {/* Mobile Close Button */}
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-5 scrollbar-thin scrollbar-thumb-slate-800">
          {navigationSections.map((section) => {
            // Filter items user has permission to view
            const visibleItems = section.items.filter(
              (item) => !item.permission || hasPermission(item.permission)
            );

            // Don't render empty sections
            if (visibleItems.length === 0) return null;

            return (
              <div key={section.title} className="space-y-1">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {section.title}
                </p>

                <div className="mt-1 space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={onCloseMobile}
                        className={({ isActive }) =>
                          `group flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition ${
                            isActive
                              ? "bg-blue-600/15 text-blue-400 font-semibold"
                              : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                          }`
                        }
                      >
                        {/* isActive is a boolean value provided automatically by React Router's NavLink. It tells you whether the link matches the current URL. */}
                        {({ isActive }) => (
                          <>
                            <Icon
                              className={`h-4 w-4 shrink-0 transition ${
                                isActive
                                  ? "text-blue-400"
                                  : "text-slate-400 group-hover:text-slate-300"
                              }`}
                            />
                            <span>{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Sidebar Footer: Organization context */}
        <div className="border-t border-slate-800 p-4">
          <div className="rounded-lg bg-slate-950/60 p-3 border border-slate-800/60">
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Active Tenant
            </p>
            <p className="mt-0.5 truncate text-xs font-semibold text-slate-200">
              Org #{user?.organizationId ?? "—"}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
