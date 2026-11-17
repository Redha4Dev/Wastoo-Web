import Link from "next/link";
import {
  ChartNoAxesCombined,
  Clock3,
  Recycle,
  Truck,
} from "lucide-react";

const summaryItems = [
  {
    title: "Intake this week",
    detail: "Received weight",
    icon: Recycle,
    featured: true,
  },
  {
    title: "Awaiting confirmation",
    detail: "Incoming deliveries",
    icon: Clock3,
    href: "/center/deliveries",
  },
  {
    title: "Confirmed deliveries",
    detail: "This week",
    icon: Truck,
    href: "/center/history",
  },
  {
    title: "Accepted materials",
    detail: "Facility categories",
    icon: ChartNoAxesCombined,
    href: "/center/profile",
  },
];

export default function RecyclingCenterPage() {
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
            Your intake activity and center operations at a glance.
          </p>
        </header>

        <section
          aria-label="Center summary"
          className="grid gap-4 sm:grid-cols-2"
        >
          {summaryItems.map(({ title, detail, icon: Icon, featured, href }) => {
            const content = (
              <>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2
                      className={
                        featured
                          ? "text-sm font-medium text-primary-foreground/80"
                          : "text-sm font-medium text-muted-foreground"
                      }
                    >
                      {title}
                    </h2>
                    <p
                      className={
                        featured
                          ? "mt-5 text-2xl font-semibold tracking-tight text-primary-foreground"
                          : "mt-5 text-2xl font-semibold tracking-tight text-foreground"
                      }
                    >
                      No data yet
                    </p>
                    <p
                      className={
                        featured
                          ? "mt-1 text-sm text-primary-foreground/75"
                          : "mt-1 text-sm text-muted-foreground"
                      }
                    >
                      {detail}
                    </p>
                  </div>
                  <span
                    className={
                      featured
                        ? "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10 text-primary-foreground"
                        : "flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
                    }
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                </div>
              </>
            );

            return href ? (
              <Link
                key={title}
                href={href}
                className="rounded-xl border border-border bg-card p-5 shadow-sm transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {content}
              </Link>
            ) : (
              <div
                key={title}
                className="rounded-xl bg-primary p-5 shadow-sm"
              >
                {content}
              </div>
            );
          })}
        </section>

        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(18rem,0.9fr)]">
          <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-foreground">
                  Intake volume
                </h2>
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

          <div className="rounded-xl border border-border bg-card p-5 shadow-sm sm:p-6">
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
