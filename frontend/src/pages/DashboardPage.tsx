import { useMemo, useState } from "react";
import { ArrowDownAZ, ArrowUpAZ, RefreshCcw, Search, Wifi, XCircle } from "lucide-react";
import { Button } from "../components/Button";
import { DishCard } from "../components/DishCard";
import { DishSkeleton } from "../components/DishSkeleton";
import { StateMessage } from "../components/StateMessage";
import { useToast } from "../context/ToastContext";
import { useDishSocket } from "../hooks/useDishSocket";
import { useDishes, useToggleDish } from "../hooks/useDishes";
import type { DishStatusFilter } from "../types/dish";
import { filterDishes } from "../utils/filterDishes";

const PAGE_SIZE = 8;

export const DashboardPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<DishStatusFilter>("all");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const { showToast } = useToast();
  const { data: dishes = [], isLoading, isError, error, refetch, isFetching } = useDishes();
  const toggleDishMutation = useToggleDish();

  useDishSocket();

  const filteredDishes = useMemo(
    () => filterDishes({ dishes, searchTerm, status: statusFilter, sortDirection }),
    [dishes, searchTerm, sortDirection, statusFilter]
  );

  const totalPages = Math.max(1, Math.ceil(filteredDishes.length / PAGE_SIZE));
  const visibleDishes = filteredDishes.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const publishedCount = dishes.filter((dish) => dish.isPublished).length;

  const handleFilterChange = (filter: DishStatusFilter) => {
    setStatusFilter(filter);
    setCurrentPage(1);
  };

  const handleToggleDish = (dishId: number) => {
    toggleDishMutation.mutate(dishId, {
      onSuccess: (dish) => {
        showToast(`${dish.dishName} ${dish.isPublished ? "published" : "unpublished"} successfully`);
      }
    });
  };

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-muted">Total dishes</p>
          <p className="mt-2 text-3xl font-bold">{dishes.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-muted">Published</p>
          <p className="mt-2 text-3xl font-bold text-herb">{publishedCount}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm text-muted">Realtime status</p>
          <p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-ocean">
            <Wifi className="h-4 w-4" />
            Listening for updates
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-3 text-sm outline-none transition focus:border-ocean focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-cyan-950"
            placeholder="Search dishes"
            value={searchTerm}
            onChange={(event) => {
              setSearchTerm(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {(["all", "published", "unpublished"] as DishStatusFilter[]).map((filter) => (
            <Button
              key={filter}
              variant={statusFilter === filter ? "primary" : "secondary"}
              onClick={() => handleFilterChange(filter)}
            >
              {filter[0].toUpperCase() + filter.slice(1)}
            </Button>
          ))}
          <Button
            icon={
              sortDirection === "asc" ? (
                <ArrowDownAZ className="h-4 w-4" />
              ) : (
                <ArrowUpAZ className="h-4 w-4" />
              )
            }
            variant="secondary"
            onClick={() => setSortDirection((currentValue) => (currentValue === "asc" ? "desc" : "asc"))}
          >
            Sort
          </Button>
          <Button
            disabled={isFetching}
            icon={<RefreshCcw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />}
            variant="secondary"
            onClick={() => void refetch()}
          >
            Refresh
          </Button>
        </div>
      </section>

      {isLoading ? (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: PAGE_SIZE }).map((_, index) => (
            <DishSkeleton key={index} />
          ))}
        </section>
      ) : isError ? (
        <StateMessage
          action={
            <Button icon={<RefreshCcw className="h-4 w-4" />} onClick={() => void refetch()}>
              Retry
            </Button>
          }
          description={error instanceof Error ? error.message : "The dishes could not be loaded."}
          icon={<XCircle className="h-6 w-6" />}
          title="Unable to load dishes"
        />
      ) : visibleDishes.length === 0 ? (
        <StateMessage
          description="Try adjusting the search term or status filter."
          icon={<Search className="h-6 w-6" />}
          title="No dishes found"
        />
      ) : (
        <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleDishes.map((dish) => (
            <DishCard
              key={dish.dishId}
              dish={dish}
              isUpdating={toggleDishMutation.isPending && toggleDishMutation.variables === dish.dishId}
              onToggle={handleToggleDish}
            />
          ))}
        </section>
      )}

      {!isLoading && !isError && filteredDishes.length > PAGE_SIZE ? (
        <section className="flex items-center justify-between gap-3">
          <Button
            disabled={currentPage === 1}
            variant="secondary"
            onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
          >
            Previous
          </Button>
          <p className="text-sm text-muted">
            Page {currentPage} of {totalPages}
          </p>
          <Button
            disabled={currentPage === totalPages}
            variant="secondary"
            onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
          >
            Next
          </Button>
        </section>
      ) : null}
    </div>
  );
};
