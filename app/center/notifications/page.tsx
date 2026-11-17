import { Bell } from "lucide-react";

export default function CenterNotificationsPage() {
  return (
    <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Updates related to your recycling center.
          </p>
        </header>

        <section
          className="mt-8 flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-12 text-center"
          aria-labelledby="notifications-empty-title"
        >
          <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <Bell className="size-6" aria-hidden="true" />
          </div>
          <h2
            id="notifications-empty-title"
            className="text-lg font-semibold text-foreground"
          >
            No notifications
          </h2>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            Center updates will appear here when available.
          </p>
        </section>
      </div>
    </main>
  );
}
