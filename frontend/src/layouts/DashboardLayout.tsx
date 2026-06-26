import type { ReactNode } from "react";
import { Moon, Sun, Utensils } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { Button } from "../components/Button";

export const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-ink transition-colors dark:bg-slate-950 dark:text-white">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ocean text-white">
              <Utensils className="h-5 w-5" />
            </span>
            <div>
              <h1 className="text-lg font-bold leading-tight">Dish Management</h1>
              <p className="text-xs text-muted">Realtime publishing dashboard</p>
            </div>
          </div>
          <Button
            aria-label="Toggle theme"
            icon={isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            variant="secondary"
            onClick={toggleTheme}
          >
            <span className="hidden sm:inline">{isDarkMode ? "Light" : "Dark"}</span>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
};
