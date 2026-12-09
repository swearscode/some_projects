import { SignIn } from '@clerk/react';

export default function AuthForm() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-teal-700">Welldone Health</h1>
        <p className="text-sm text-slate-500 mt-1">Clinic Operations & Patient Queue</p>
      </div>
      <SignIn />
    </div>
  );
}