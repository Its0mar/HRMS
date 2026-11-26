import { useForm } from "react-hook-form";
import { useLogin } from "../hooks/useLogin";
import { loginSchema, type LoginCredentials } from "../types";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import { AlertCircle, Loader2, Mail, Lock } from "lucide-react";


export function LoginForm() {
    const { mutate: login, isPending, error } = useLogin();
    const {register, handleSubmit, formState: {errors}} = useForm<LoginCredentials>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            identifier: '',
            password: '',
        }
    });

    const onSubmit = (data: LoginCredentials) => login(data);

    const getErrorMessage = () => {
    if (!error) return null;

    if (axios.isAxiosError(error)) {
        // Server returned an error response
        if (error.response) {
            const status = error.response.status;

            if (status === 429) {
                return 'Too many requests. Please try again later.';
            }

            if (status >= 500) {
                return 'Server error. Please try again later.';
            }

            if (status === 401) {
                return 'Invalid credentials.';
            }

            return error.response.data?.errors?.[0]?.description
                || 'Something went wrong. Please try again.';
        }

        // No response: API down, network issue, or timeout
        if (error.request) {
            return 'Unable to connect to the server. Please try again later.';
        }
    }

    return 'An unexpected error occurred. Please try again.';
};

    const serverError = getErrorMessage();

    return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Server Error Alert */}
      {serverError && (
        <div className="flex items-center gap-2.5 rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}
      {/* Identifier Input */}
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Email or Username
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            {...register('identifier')}
            type="text"
            placeholder="admin@hrms.com"
            disabled={isPending}
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>
        {errors.identifier && (
          <p className="mt-1 text-xs text-red-400">{errors.identifier.message}</p>
        )}
      </div>
      {/* Password Input */}
      <div>
        <label className="mb-1 block text-xs font-medium text-slate-300">
          Password
        </label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            {...register('password')}
            type="password"
            placeholder="••••••••"
            disabled={isPending}
            className="w-full rounded-lg border border-slate-700 bg-slate-950/60 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 disabled:opacity-50"
          />
        </div>
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
        )}
      </div>
      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Signing in...</span>
          </>
        ) : (
          'Sign In'
        )}
      </button>
    </form>
  );
}