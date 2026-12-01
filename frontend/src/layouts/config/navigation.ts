import type { LucideIcon } from "lucide-react";
import {
  Building2,
  Briefcase,
  Users,
  Clock,
  CalendarDays,
  CalendarCheck,
  ReceiptText,
  ShieldCheck,
} from "lucide-react";

export interface NavItem {
  label: string;
  path: string;
  icon: LucideIcon;
  permission?: string; // If undefined, visible to all authenticated users
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

export const navigationSections: NavSection[] = [
  {
    title: "Organization",
    items: [
      {
        label: "Departments",
        path: "/departments",
        icon: Building2,
        permission: "departments.view",
      },
      {
        label: "Positions",
        path: "/positions",
        icon: Briefcase,
        permission: "positions.view",
      },
    ],
  },
  {
    title: "Workforce",
    items: [
      {
        label: "Employees",
        path: "/employees",
        icon: Users,
        permission: "employees.view",
      },
      {
        label: "Attendance",
        path: "/attendance",
        icon: Clock,
        permission: "attendance.view",
      },
      {
        label: "Leaves",
        path: "/leaves",
        icon: CalendarDays,
        permission: "leaves_leaveRequest.View",
      },
      {
        label: "Work Schedules",
        path: "/work-schedules",
        icon: CalendarCheck,
        permission: "workSchedules.manage",
      },
    ],
  },
  {
    title: "Finance",
    items: [
      {
        label: "Payroll",
        path: "/payroll",
        icon: ReceiptText,
      },
    ],
  },
  {
    title: "Administration",
    items: [
      {
        label: "Roles & Access",
        path: "/roles",
        icon: ShieldCheck,
        permission: "roles.view",
      },
    ],
  },
];
