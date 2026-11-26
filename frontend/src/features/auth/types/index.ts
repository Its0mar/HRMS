import z from "zod";
import type { User } from "../../../store/useAuthStore";

//Login

export const loginSchema = z.object({
    identifier: z.string().min(3, 'Username or Email must be at least 3 characters'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type LoginCredentials = z.infer<typeof loginSchema>

export interface LoginResponse {
    user: User;
    accessToken: string;
}


//Organization Registration

export const orgRegisterSchema = z
  .object({
    // Organization Info
    organizationName: z
      .string()
      .min(3, "Organization name must be at least 3 characters")
      .max(30, "Organization name must be at most 30 characters"),
    organizationCode: z
      .string()
      .min(3, "Organization code must be at least 3 characters")
      .max(10, "Organization code must be at most 10 characters")
      .regex(/^[a-zA-Z0-9_-]+$/, "Code can only contain letters, numbers, underscores, and hyphens"),
    organizationEmail: z
      .string()
      .email("Invalid organization email format")
      .max(40, "Organization email must be at most 40 characters"),
    address: z
      .string()
      .max(100, "Address must be at most 100 characters")
      .optional()
      .or(z.literal("")),
    website: z
      .string()
      .url("Invalid website URL")
      .max(100, "Website URL must be at most 100 characters")
      .optional()
      .or(z.literal("")),
    logoUrl: z
      .string()
      .url("Invalid logo URL")
      .max(300, "Logo URL must be at most 300 characters")
      .optional()
      .or(z.literal("")),
    // Owner Info
    ownerUsername: z
      .string()
      .min(3, "Owner username must be at least 3 characters")
      .max(20, "Owner username must be at most 20 characters"),
    ownerEmail: z
      .string()
      .email("Invalid owner email format")
      .max(40, "Owner email must be at most 40 characters"),
    firstName: z
      .string()
      .min(2, "First name is required")
      .max(20, "First name must be at most 20 characters"),
    lastName: z
      .string()
      .min(2, "Last name is required")
      .max(20, "Last name must be at most 20 characters"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(100, "Password must be at most 100 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export type OrgRegisterFormValues = z.infer<typeof orgRegisterSchema>;
// The payload sent to ASP.NET Core (without confirmPassword)
export type OrgRegisterPayload = Omit<OrgRegisterFormValues, "confirmPassword">;

export interface OrgRegisterResponse {
  organizationId: number;
  ownerUserId: number;
}

//Change Password

export const changePasswordSchema = z.object({
    oldPassword: z.string().min(8, 'Old password must be at least 8 characters'),
    newPassword: z.string().min(8, 'New password must be at least 8 characters'),
    confirmNewPassword: z.string().min(8, 'Please confirm your new password'),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: 'New passwords do not match',
    path: ['confirmNewPassword'],
}).refine((data) => data.newPassword !== data.oldPassword, {
    message: 'New password must be different from current password',
    path: ['newPassword'],
});

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
export type ChangePasswordPayload = Omit<ChangePasswordFormValues, "confirmNewPassword">;

export interface ChangePasswordResponse {
  message: string;
}