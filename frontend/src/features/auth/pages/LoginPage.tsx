import { LoginForm } from '../components/LoginForm';

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        
        {/* Header Branding */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white shadow-lg shadow-blue-600/30">
            H
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">HRMS Portal</h1>
          <p className="mt-1 text-sm text-slate-400">Sign in to your organization dashboard</p>
        </div>

        {/* Embedded Pure Form */}
        <LoginForm />

      </div>
    </div>
  );
}