"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChartNoAxesCombined,
  History,
  LayoutDashboard,
  LogOut,
  Tags,
  Truck,
  Building2,
} from "lucide-react";

import { useAuth } from "@/context/AuthProvider";
import { Skeleton } from "@/components/ui/skeleton";

const navigationSections = [
  {
    title: "OPERATIONS",
    items: [
      { title: "Deliveries", href: "/center/deliveries", icon: Truck },
      { title: "Intake history", href: "/center/history", icon: History },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { title: "Material prices", href: "/center/prices", icon: Tags },
      { title: "Facility profile", href: "/center/profile", icon: Building2 },
    ],
  },
  {
    title: "INSIGHTS",
    items: [
      {
        title: "Weekly reports",
        href: "/center/reports",
        icon: ChartNoAxesCombined,
      },
      {
        title: "Notifications",
        href: "/center/notifications",
        icon: Bell,
      },
    ],
  },
];

function NavigationLink({
  href,
  title,
  icon: Icon,
  active,
}: {
  href: string;
  title: string;
  icon: typeof LayoutDashboard;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className="flex min-h-10 items-center gap-3 rounded-lg px-3 text-sm text-sidebar-foreground transition-colors hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-primary"
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span>{title}</span>
    </Link>
  );
}

export default function CenterLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user, loading, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }
  }, [loading, pathname, router, user]);

  if (loading || !user) {
    return (
      <main
        className="min-h-screen bg-background px-5 py-10 sm:px-8"
        aria-busy="true"
      >
        <div className="mx-auto max-w-5xl space-y-3">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="h-9 w-64" />
          <Skeleton className="h-4 w-32" />
        </div>
      </main>
    );
  }

  if (user.role !== "RECYCLING_CENTER") {
    return (
      <main className="min-h-screen bg-background px-5 py-10 sm:px-8">
        <section
          className="mx-auto flex max-w-xl items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-destructive"
          role="alert"
        >
          <div>
            <h1 className="font-semibold">Access denied</h1>
            <p className="mt-1 text-sm">
              This workspace is only available to recycling center accounts.
            </p>
          </div>
        </section>
      </main>
    );
  }

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-background md:flex">
      <aside className="hidden min-h-screen w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground md:flex">
        <Link
          href="/center"
          className="flex min-h-[76px] items-center gap-3 border-b border-sidebar-border px-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        >
          <span className="flex size-10 items-center justify-center rounded-xl bg-sidebar-primary text-lg font-bold text-sidebar-primary-foreground">
            W
          </span>
          <span className="min-w-0">
            <span className="block truncate font-semibold tracking-tight text-sidebar-primary">
              Wasto Center
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              Management Portal
            </span>
          </span>
        </Link>

        <nav
          aria-label="Recycling Center workspace"
          className="flex-1 overflow-y-auto px-3 py-5"
        >
          <NavigationLink
            href="/center"
            title="Overview"
            icon={LayoutDashboard}
            active={pathname === "/center"}
          />

          {navigationSections.map((section) => (
            <section key={section.title} className="mt-6">
              <h2 className="mb-2 px-3 text-[10px] font-semibold tracking-wider text-muted-foreground">
                {section.title}
              </h2>
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <NavigationLink
                      {...item}
                      active={
                        pathname === item.href ||
                        pathname.startsWith(`${item.href}/`)
                      }
                    />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 text-sm text-sidebar-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
          >
            <LogOut className="size-4" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <div className="border-b border-sidebar-border bg-sidebar px-4 py-3 md:hidden">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/center"
              className="font-semibold tracking-tight text-sidebar-primary"
            >
              Wasto Center
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 text-sm text-sidebar-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            >
              <LogOut className="size-4" aria-hidden="true" />
              Log out
            </button>
          </div>
          <nav
            aria-label="Recycling Center workspace"
            className="mt-3 flex gap-1 overflow-x-auto pb-1 text-sm"
          >
            <Link
              href="/center"
              aria-current={pathname === "/center" ? "page" : undefined}
              className="shrink-0 rounded-lg px-3 py-2 text-sidebar-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-primary"
            >
              Overview
            </Link>
            {navigationSections.flatMap((section) =>
              section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)
                      ? "page"
                      : undefined
                  }
                  className="shrink-0 rounded-lg px-3 py-2 text-sidebar-foreground aria-[current=page]:bg-sidebar-accent aria-[current=page]:font-semibold aria-[current=page]:text-sidebar-primary"
                >
                  {item.title}
                </Link>
              )),
            )}
          </nav>
        </div>
        {children}
      </div>
    </div>
  );
}
