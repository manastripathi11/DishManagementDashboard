import { CheckCircle2, PauseCircle } from "lucide-react";

export const StatusBadge = ({ isPublished }: { isPublished: boolean }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
      isPublished
        ? "bg-emerald-50 text-herb ring-1 ring-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:ring-emerald-800"
        : "bg-amber-50 text-saffron ring-1 ring-amber-200 dark:bg-amber-950 dark:text-amber-300 dark:ring-amber-800"
    }`}
  >
    {isPublished ? <CheckCircle2 className="h-3.5 w-3.5" /> : <PauseCircle className="h-3.5 w-3.5" />}
    {isPublished ? "Published" : "Unpublished"}
  </span>
);
