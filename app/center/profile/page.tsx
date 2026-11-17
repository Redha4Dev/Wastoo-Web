import { Building2, Recycle } from "lucide-react";

export default function CenterProfilePage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Facility profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Facility information and accepted waste categories.
          </p>
        </header>

        <div className="mt-8 space-y-8">
          <section aria-labelledby="facility-information-title">
            <div className="flex items-center gap-3">
              <Building2
                className="size-5 text-muted-foreground"
                aria-hidden="true"
              />
              <h2
                id="facility-information-title"
                className="text-lg font-semibold text-foreground"
              >
                Facility information
              </h2>
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <p className="text-sm text-muted-foreground">
                Facility information will appear here when available.
              </p>
            </div>
          </section>

          <section aria-labelledby="accepted-categories-title">
            <div className="flex items-center gap-3">
              <Recycle
                className="size-5 text-muted-foreground"
                aria-hidden="true"
              />
              <h2
                id="accepted-categories-title"
                className="text-lg font-semibold text-foreground"
              >
                Accepted waste categories
              </h2>
            </div>
            <div className="mt-4 rounded-xl border border-dashed border-border px-6 py-10 text-center">
              <p className="text-sm text-muted-foreground">
                Accepted categories will appear here when available.
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
