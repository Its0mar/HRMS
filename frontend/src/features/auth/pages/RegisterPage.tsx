import { RegisterForm } from "../components/RegisterForm";

export function RegisterPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 px-4 py-12">
      {/* Background Glow Effect */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white">
            Register Your Organization
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Set up your organization tenant and primary administrator account
          </p>
        </div>

        <RegisterForm />
      </div>
    </div>
  );
}