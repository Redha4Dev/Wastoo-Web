import Link from "next/link";
import { FileQuestion } from "lucide-react";

export default function CenterDeliveryDetailsPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Delivery details
          </h1>
        </header>

        <section
          className="mt-8 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-12 text-center"
          aria-labelledby="delivery-details-empty-title"
        >
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <FileQuestion className="size-6" aria-hidden="true" />
          </div>
          <h2
            id="delivery-details-empty-title"
            className="text-lg font-semibold text-foreground"
          >
            No delivery details to show
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            There is no delivery information available for this page.
          </p>
          <Link
            href="/center/deliveries"
            className="mt-5 inline-flex min-h-11 items-center rounded-md px-4 text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Back to deliveries
          </Link>
        </section>
      </div>
    </main>
  );
}
