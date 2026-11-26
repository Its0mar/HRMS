import { AlertCircle, Eye, EyeOff, Key, KeyRound, Loader2, X, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import { useChangePassword } from "../hooks/useChangePassword";
import { useForm } from "react-hook-form";
import { changePasswordSchema, type ChangePasswordFormValues } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";


interface ChangePasswordModalProps {
  onClose: () => void;
}

export function ChangePasswordModal({  onClose } : ChangePasswordModalProps) {

    const [showOld, setShowOld] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const { mutate, isPending, error } = useChangePassword({
        onSuccess: () => {
            onClose();
        }
    });

    const {register, handleSubmit, formState: {errors}} = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            oldPassword: "",
            newPassword: "",
            confirmNewPassword: ""
        }
    })

    const onSubmit = (data: ChangePasswordFormValues) => {
        mutate({
            oldPassword: data.oldPassword,
            newPassword: data.newPassword
        });
    }

      const getServerErrorMessage = () => {
    if (!error) return null;
    if (axios.isAxiosError(error)) {
      return (
        error.response?.data?.errors?.[0]?.description ||
        "Failed to update password. Please check your current password."
      );
    }
    return "An unexpected error occurred.";
  };
  const serverError = getServerErrorMessage();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            
        };
        
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

     return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Modal Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl backdrop-blur-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-white">Change Password</h3>
              <p className="text-xs text-slate-400">
                Update your account password
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {/* Server Error Alert */}
        {serverError && (
          <div className="mt-4 flex items-center gap-2.5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{serverError}</span>
          </div>
        )}
        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
          {/* Current Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Current Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("oldPassword")}
                type={showOld ? "text" : "password"}
                placeholder="••••••••"
                disabled={isPending}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowOld((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showOld ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.oldPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.oldPassword.message}</p>
            )}
          </div>
          {/* New Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              New Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("newPassword")}
                type={showNew ? "text" : "password"}
                placeholder="••••••••"
                disabled={isPending}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowNew((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.newPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.newPassword.message}</p>
            )}
          </div>
          {/* Confirm New Password */}
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-300">
              Confirm New Password <span className="text-red-400">*</span>
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                {...register("confirmNewPassword")}
                type={showConfirm ? "text" : "password"}
                placeholder="••••••••"
                disabled={isPending}
                className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-10 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 disabled:opacity-50"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
              >
                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.confirmNewPassword && (
              <p className="mt-1 text-xs text-red-400">{errors.confirmNewPassword.message}</p>
            )}
          </div>
          {/* Action Buttons */}
          <div className="mt-6 flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="rounded-lg border border-slate-700 px-4 py-2.5 text-xs font-medium text-slate-300 transition hover:bg-slate-800 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <span>Update Password</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

}