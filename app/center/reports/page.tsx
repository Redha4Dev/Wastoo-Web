import { ChartNoAxesCombined } from "lucide-react";

export default function CenterWeeklyReportsPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Weekly intake reports
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Review received weight and material volumes by week.
          </p>
        </header>

        <section
          className="mt-8 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-12 text-center"
          aria-labelledby="reports-empty-title"
        >
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <ChartNoAxesCombined className="size-6" aria-hidden="true" />
          </div>
          <h2
            id="reports-empty-title"
            className="text-lg font-semibold text-foreground"
          >
            No weekly report available
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Weekly intake totals and material breakdowns will appear here when
            report data is available.
          </p>
        </section>
      </div>
    </main>
  );
}
