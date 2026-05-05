import type { PropsWithChildren } from "react";

export function AuthCard({ children }: PropsWithChildren) {
  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      {children}
    </div>
  );
}
