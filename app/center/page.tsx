"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ChartNoAxesCombined,
  Clock3,
  MapPin,
  Recycle,
  Truck,
} from "lucide-react";

import { Skeleton } from "@/components/ui/skeleton";
import { centerService, type CenterDashboard } from "@/services/center.service";

function categoryLabel(count: number) {
  return `${count} ${count === 1 ? "category" : "categories"}`;
}

export default function RecyclingCenterPage() {
  const [dashboard, setDashboard] = useState<CenterDashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    centerService
      .getDashboard()
      .then((data) => {
        if (active) {
          setDashboard(data);
          setError(false);
        }
      })
      .catch((requestError: unknown) => {
        if (active) {
          console.error("Failed to load the center dashboard:", requestError);
          setError(true);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const retryDashboard = () => {
    setLoading(true);
    setError(false);

    void centerService
      .getDashboard()
      .then(setDashboard)
      .catch((requestError: unknown) => {
        console.error("Failed to load the center dashboard:", requestError);
        setError(true);
      })
      .finally(() => setLoading(false));
  };

  return (
    <main className="min-h-screen bg-background px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="text-sm font-medium text-muted-foreground">
            Recycling Center
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
            Dashboard
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Center information and operations at a glance.
          </p>
        </header>

        <section
          aria-labelledby="center-details-title"
          aria-busy={loading}
          className="rounded-xl border border-border bg-card p-5 sm:p-6"
        >
          {loading ? (
            <div className="space-y-5" aria-label="Loading center details">
              <Skeleton className="h-6 w-56" />
              <Skeleton className="h-4 w-72 max-w-full" />
              <div className="grid gap-5 border-t border-border pt-5 sm:grid-cols-3">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-12 w-full" />
              </div>
            </div>
          ) : error ? (
            <div role="alert" className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2
                  id="center-details-title"
                  className="font-semibold text-foreground"
                >
                  Center information unavailable
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  We couldn&apos;t load your center details. Try again.
                </p>
              </div>
              <button
                type="button"
                onClick={retryDashboard}
                className="inline-flex min-h-10 items-center rounded-md border border-border px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Retry
              </button>
            </div>
          ) : dashboard ? (
            <>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h2
                    id="center-details-title"
                    className="text-xl font-semibold tracking-tight text-foreground"
                  >
                    {dashboard.name?.trim() || "Collection center"}
                  </h2>
                  {dashboard.owner_name?.trim() && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Owner: {dashboard.owner_name}
                    </p>
                  )}
                  <p className="mt-2 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                    <MapPin
                      className="mt-1 size-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{dashboard.address}</span>
                  </p>
                </div>
              </div>

              <dl className="mt-5 grid gap-5 border-t border-border pt-5 sm:grid-cols-3">
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Recycle className="size-4" aria-hidden="true" />
                    Accepted categories
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {categoryLabel(dashboard.accepted_categories)}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock3 className="size-4" aria-hidden="true" />
                    Opening hours
                  </dt>
                  <dd className="mt-1 break-words font-medium text-foreground">
                    {dashboard.opening_hours?.trim() || "Not provided"}
                  </dd>
                </div>
                <div>
                  <dt className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock3 className="size-4" aria-hidden="true" />
                    Recommended times
                  </dt>
                  <dd className="mt-1 font-medium text-foreground">
                    {dashboard.recommended_time ?? "Not provided"}
                  </dd>
                </div>
              </dl>
            </>
          ) : null}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.9fr)]">
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-foreground">Intake volume</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Weekly received weight by material.
                </p>
              </div>
              <Link
                href="/center/reports"
                className="inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                View reports
              </Link>
            </div>
            <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-border px-5 py-8 text-center">
              <ChartNoAxesCombined
                className="size-6 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-medium text-foreground">
                No intake data available
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Volume analytics will appear here when data is available.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-foreground">
                  Recent deliveries
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Latest activity for your center.
                </p>
              </div>
              <Link
                href="/center/deliveries"
                className="inline-flex min-h-10 items-center rounded-md px-2 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                View all
              </Link>
            </div>
            <div className="mt-6 flex min-h-52 flex-col items-center justify-center rounded-lg border border-dashed border-border px-5 py-8 text-center">
              <Truck
                className="size-6 text-muted-foreground"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-medium text-foreground">
                No recent deliveries
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                New delivery activity will appear here.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
