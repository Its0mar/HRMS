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
import { PERMISSIONS } from "../../features/auth/constants/permissions";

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
        permission: PERMISSIONS.DEPARTMENTS.VIEW,
      },
      {
        label: "Positions",
        path: "/positions",
        icon: Briefcase,
        permission: PERMISSIONS.POSITIONS.VIEW,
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
        permission: PERMISSIONS.EMPLOYEES.VIEW,
      },
      {
        label: "Attendance",
        path: "/attendance",
        icon: Clock,
        permission: PERMISSIONS.ATTENDANCE.VIEW,
      },
      {
        label: "Leaves",
        path: "/leaves",
        icon: CalendarDays,
        permission: PERMISSIONS.LEAVE_REQUESTS.VIEW,
      },
      {
        label: "Work Schedules",
        path: "/work-schedules",
        icon: CalendarCheck,
        permission: PERMISSIONS.WORK_SCHEDULES.MANAGE,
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
        permission: PERMISSIONS.ROLES.VIEW,
      },
    ],
  },
];
