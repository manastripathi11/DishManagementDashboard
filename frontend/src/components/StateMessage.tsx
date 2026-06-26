import type { ReactNode } from "react";

interface StateMessageProps {
  icon: ReactNode;
  title: string;
  description: string;
  action?: ReactNode;
}

export const StateMessage = ({ action, description, icon, title }: StateMessageProps) => (
  <div className="flex min-h-72 flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
    <div className="mb-4 rounded-full bg-slate-100 p-3 text-ocean dark:bg-slate-800">{icon}</div>
    <h2 className="text-lg font-bold text-ink dark:text-white">{title}</h2>
    <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
    {action ? <div className="mt-5">{action}</div> : null}
  </div>
);
