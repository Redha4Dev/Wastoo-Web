"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import { getRoleHomePath } from "@/lib/role-routes";

type PublicRole = "CITIZEN" | "COLLECTOR" | "RECYCLING_CENTER";

const roles: { value: PublicRole; label: string; description: string }[] = [
  {
    value: "CITIZEN",
    label: "Individual / Supplier",
    description: "Publish recyclable materials and connect with collectors.",
  },
  {
    value: "COLLECTOR",
    label: "Collector",
    description: "Discover nearby materials and manage pickups.",
  },
  {
    value: "RECYCLING_CENTER",
    label: "Recycling Center",
    description: "Connect with suppliers and acquire recyclable materials.",
  },
];

export default function CompleteProfilePage() {
  const { user, loading, completeOnboarding } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<PublicRole | null>(null);
  const [name, setName] = useState(() => user?.name ?? "");
  const nameTouched = useRef(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!nameTouched.current) setName(user?.name ?? "");
    if (!loading && !user) router.replace("/login");
    if (user?.onboardingCompleted && user.role) {
      router.replace(getRoleHomePath(user.role));
    }
  }, [loading, user, router]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    if (!user) {
      router.replace("/login");
      return;
    }

    const compactPhone = phone.trim().replace(/[()\s.-]/g, "");
    const validPhone = compactPhone.startsWith("+")
      ? /^\+[1-9]\d{7,14}$/.test(compactPhone)
      : /^(?:[2-7]\d{8}|0[2-7]\d{8})$/.test(compactPhone);
    const displayName = name.trim();
    if (!role) {
      setError("Choose an account type to continue.");
      return;
    }
    if (displayName.length > 100) {
      setError("Display name must be 100 characters or fewer.");
      return;
    }
    if (!validPhone) {
      setError("Enter a valid phone number, such as 0550 12 34 56 or +33 6 12 34 56 78.");
      return;
    }

    setSubmitting(true);
    try {
      await completeOnboarding({
        role,
        name: displayName || undefined,
        phone: phone.trim(),
      });
    } catch (requestError) {
      const response = (
        requestError as {
          response?: { data?: { message?: unknown } };
        }
      ).response?.data?.message;
      setError(
        Array.isArray(response)
          ? response.join(" ")
          : typeof response === "string"
            ? response
            : "Your profile could not be completed. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || !user || user.onboardingCompleted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-white text-sm text-[#64746e]">
        Loading your profile…
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f8f6] px-4 py-10 sm:px-6">
      <form
        onSubmit={submit}
        className="mx-auto max-w-xl rounded-3xl bg-white p-6 shadow-sm sm:p-9"
      >
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#087F5B] text-xl text-white">
          ♻
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-[#172B2A]">
          Welcome to Wastoo
        </h1>
        <p className="mt-2 text-sm leading-6 text-[#64746e]">
          Your account is almost ready. Tell us a little about yourself.
        </p>

        <fieldset className="mt-7 space-y-3">
          <legend className="mb-3 text-sm font-semibold text-[#172B2A]">
            I want to join as
          </legend>
          {roles.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setRole(item.value)}
              aria-pressed={role === item.value}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                role === item.value
                  ? "border-[#087F5B] bg-[#f0faf6]"
                  : "border-[#e3ebe6] bg-white hover:border-[#9bcbbb]"
              }`}
            >
              <span className="block text-sm font-semibold text-[#172B2A]">
                {item.label}
              </span>
              <span className="mt-1 block text-xs leading-5 text-[#64746e]">
                {item.description}
              </span>
            </button>
          ))}
        </fieldset>

        <label className="mt-6 block text-sm font-semibold text-[#172B2A]">
          Display name
          <input
            value={name}
            onChange={(event) => {
              nameTouched.current = true;
              setName(event.target.value);
              setError("");
            }}
            autoComplete="name"
            maxLength={100}
            className="mt-2 h-12 w-full rounded-xl border border-[#e0e8e3] bg-[#f8faf9] px-4 font-normal outline-none focus:border-[#087F5B]"
          />
        </label>
        <p className="mt-1 text-xs text-[#7a8983]">
          Prefilled from your Google profile. You can edit how your name
          appears on Wastoo.
        </p>

        <label className="mt-5 block text-sm font-semibold text-[#172B2A]">
          Phone number
          <span className="mt-2 flex h-12 items-center rounded-xl border border-[#e0e8e3] bg-[#f8faf9] px-3 focus-within:border-[#087F5B]">
            <span className="mr-3 border-r border-[#d8e1dc] pr-3 text-sm text-[#52655e]">
              DZ&nbsp; +213
            </span>
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
              inputMode="tel"
              placeholder="0550 12 34 56"
              className="min-w-0 flex-1 bg-transparent font-normal outline-none"
            />
          </span>
        </label>
        <p className="mt-1 text-xs text-[#7a8983]">
          Enter an Algerian local number or a full international number with its
          + dialing code.
        </p>

        {error && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          disabled={submitting}
          className="mt-7 h-12 w-full rounded-xl bg-[#087F5B] font-semibold text-white hover:bg-[#066d4e] disabled:opacity-60"
        >
          {submitting ? "Completing registration…" : "Complete registration"}
        </button>
        <p className="mt-3 text-center text-xs leading-5 text-[#7a8983]">
          Your phone number is stored as unverified. It will only be marked
          verified after a real verification step.
        </p>
      </form>
    </main>
  );
}
