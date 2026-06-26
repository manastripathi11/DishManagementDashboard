export const DishSkeleton = () => (
  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
    <div className="aspect-[4/3] animate-pulse bg-slate-200 dark:bg-slate-800" />
    <div className="space-y-4 p-4">
      <div className="space-y-2">
        <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="h-10 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
    </div>
  </div>
);
