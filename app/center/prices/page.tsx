"use client";

import axios from "axios";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { LoaderCircle, Pencil, Plus, Tags, Trash2, X } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  centerService,
  type CenterCategoryPrice,
  type WasteCategory,
} from "@/services/center.service";

const WASTE_CATEGORIES: WasteCategory[] = [
  "PLASTIC",
  "GLASS",
  "PAPER",
  "METAL",
  "ORGANIC",
  "TEXTILE",
  "HAZARDOUS",
  "MIXED",
];

function categoryName(category: WasteCategory) {
  return category.charAt(0) + category.slice(1).toLowerCase();
}

function displayPrice(price: number) {
  return `${price.toLocaleString(undefined, {
    maximumFractionDigits: 2,
  })} DZD`;
}

function requestErrorMessage(error: unknown) {
  if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
    const message = error.response?.data?.message;
    if (Array.isArray(message)) return message.join(", ");
    if (message) return message;
  }

  return "The request could not be completed. Try again.";
}

export default function CenterPricesPage() {
  const [prices, setPrices] = useState<CenterCategoryPrice[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mutationError, setMutationError] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCategory, setNewCategory] = useState<WasteCategory | "">("");
  const [newPrice, setNewPrice] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingPrice, setEditingPrice] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    centerService
      .getCategoryPrices()
      .then((categoryPrices) => {
        if (active) setPrices(categoryPrices);
      })
      .catch((error: unknown) => {
        if (active) {
          console.error("Failed to load center category prices:", error);
          setLoadError(requestErrorMessage(error));
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const retryLoadPrices = async () => {
    setLoading(true);
    setLoadError(null);
    try {
      setPrices(await centerService.getCategoryPrices());
    } catch (error) {
      console.error("Failed to load center category prices:", error);
      setLoadError(requestErrorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const availableCategories = useMemo(() => {
    const pricedCategories = new Set(prices.map(({ category }) => category));
    return WASTE_CATEGORIES.filter(
      (category) => !pricedCategories.has(category),
    );
  }, [prices]);

  const addPrice = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newCategory || saving) return;

    const price = Number(newPrice);
    if (!Number.isFinite(price) || price < 0) return;

    setSaving(true);
    setMutationError(null);
    setNotice("");
    try {
      const created = await centerService.addCategoryPrice(newCategory, price);
      setPrices((current) =>
        [...current, created].sort((a, b) =>
          categoryName(a.category).localeCompare(categoryName(b.category)),
        ),
      );
      setNewCategory("");
      setNewPrice("");
      setShowAddForm(false);
      setNotice(`${categoryName(created.category)} price added.`);
    } catch (error) {
      console.error("Failed to add a center category price:", error);
      setMutationError(requestErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const updatePrice = async (
    event: FormEvent<HTMLFormElement>,
    id: number,
  ) => {
    event.preventDefault();
    if (saving) return;

    const price = Number(editingPrice);
    if (!Number.isFinite(price) || price < 0) return;

    setSaving(true);
    setMutationError(null);
    setNotice("");
    try {
      const updated = await centerService.updateCategoryPrice(id, price);
      setPrices((current) =>
        current.map((item) => (item.id === id ? updated : item)),
      );
      setEditingId(null);
      setEditingPrice("");
      setNotice(`${categoryName(updated.category)} price updated.`);
    } catch (error) {
      console.error("Failed to update a center category price:", error);
      setMutationError(requestErrorMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const deletePrice = async (item: CenterCategoryPrice) => {
    const name = categoryName(item.category);
    if (
      deletingId !== null ||
      !window.confirm(`Delete the ${name} price? This cannot be undone.`)
    ) {
      return;
    }

    setDeletingId(item.id);
    setMutationError(null);
    setNotice("");
    try {
      await centerService.deleteCategoryPrice(item.id);
      setPrices((current) => current.filter(({ id }) => id !== item.id));
      setNotice(`${name} price deleted.`);
    } catch (error) {
      console.error("Failed to delete a center category price:", error);
      setMutationError(requestErrorMessage(error));
    } finally {
      setDeletingId(null);
    }
  };

  const openAddForm = () => {
    setMutationError(null);
    setNotice("");
    setNewCategory(availableCategories[0] ?? "");
    setNewPrice("");
    setShowAddForm(true);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingPrice("");
    setMutationError(null);
  };

  return (
    <main className="min-h-screen bg-background px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Recycling Center
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-foreground">
              Material prices
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Set the buying price for each material your center accepts.
            </p>
          </div>
          {!loading &&
            !loadError &&
            !showAddForm &&
            availableCategories.length > 0 && (
              <button
                type="button"
                onClick={openAddForm}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <Plus className="size-4" aria-hidden="true" />
                Add price
              </button>
            )}
        </header>

        <section
          className="mt-7"
          aria-labelledby="category-prices-heading"
          aria-busy={loading}
        >
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2
              id="category-prices-heading"
              className="text-lg font-semibold text-foreground"
            >
              Category prices
            </h2>
            {!loading && !loadError && (
              <p className="text-sm text-muted-foreground">
                {prices.length} {prices.length === 1 ? "category" : "categories"}
              </p>
            )}
          </div>

          {loading ? (
            <div className="divide-y divide-border rounded-xl border border-border">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-4 px-5 py-5"
                >
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-5 w-20" />
                </div>
              ))}
            </div>
          ) : loadError ? (
            <div
              role="alert"
              className="rounded-xl border border-destructive/30 bg-destructive/5 p-5"
            >
              <p className="font-medium text-foreground">
                Category prices couldn&apos;t be loaded
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{loadError}</p>
              <button
                type="button"
                onClick={() => void retryLoadPrices()}
                className="mt-4 inline-flex min-h-10 items-center rounded-md border border-border px-3 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              {(mutationError || notice) && (
                <p
                  role={mutationError ? "alert" : "status"}
                  className={`mb-3 text-sm ${
                    mutationError ? "text-destructive" : "text-muted-foreground"
                  }`}
                >
                  {mutationError ?? notice}
                </p>
              )}

              {showAddForm && (
                <form
                  onSubmit={addPrice}
                  className="mb-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-foreground">
                      Add category price
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      aria-label="Close add category price form"
                      className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label
                        htmlFor="new-category"
                        className="text-sm font-medium text-foreground"
                      >
                        Material category
                      </label>
                      <select
                        id="new-category"
                        required
                        value={newCategory}
                        onChange={(event) =>
                          setNewCategory(event.target.value as WasteCategory)
                        }
                        className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
                      >
                        {availableCategories.map((category) => (
                          <option key={category} value={category}>
                            {categoryName(category)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="new-price"
                        className="text-sm font-medium text-foreground"
                      >
                        Price (DZD)
                      </label>
                      <Input
                        id="new-price"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        value={newPrice}
                        onChange={(event) => setNewPrice(event.target.value)}
                        placeholder="Enter price"
                        className="h-11"
                      />
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="inline-flex min-h-11 items-center rounded-lg px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving || !availableCategories.length}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {saving && (
                        <LoaderCircle
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                      )}
                      Save price
                    </button>
                  </div>
                </form>
              )}

              {prices.length ? (
                <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                  {prices.map((item) => (
                    <li key={item.id} className="px-5 py-4 sm:px-6">
                      {editingId === item.id ? (
                        <form
                          onSubmit={(event) => void updatePrice(event, item.id)}
                          className="flex flex-wrap items-end justify-between gap-4"
                        >
                          <div>
                            <p className="text-sm text-muted-foreground">
                              Material category
                            </p>
                            <p className="mt-1 font-medium text-foreground">
                              {categoryName(item.category)}
                            </p>
                          </div>
                          <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">
                            <div className="w-full space-y-2 sm:w-44">
                              <label
                                htmlFor={`price-${item.id}`}
                                className="text-sm font-medium text-foreground"
                              >
                                Price (DZD)
                              </label>
                              <Input
                                id={`price-${item.id}`}
                                type="number"
                                min="0"
                                step="0.01"
                                required
                                value={editingPrice}
                                onChange={(event) =>
                                  setEditingPrice(event.target.value)
                                }
                                className="h-11"
                              />
                            </div>
                            <button
                              type="submit"
                              disabled={saving}
                              className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={cancelEdit}
                              disabled={saving}
                              className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 text-sm font-medium text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-4">
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                              <Tags className="size-5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-medium text-foreground">
                                {categoryName(item.category)}
                              </h3>
                              <p className="mt-0.5 text-sm text-muted-foreground">
                                Buying price
                              </p>
                            </div>
                          </div>
                          <div className="flex w-full items-center justify-between gap-3 sm:w-auto sm:justify-end">
                            <p className="font-semibold tabular-nums text-foreground">
                              {displayPrice(item.price)}
                            </p>
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  setMutationError(null);
                                  setNotice("");
                                  setEditingId(item.id);
                                  setEditingPrice(String(item.price));
                                }}
                                aria-label={`Edit ${categoryName(item.category)} price`}
                                className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <Pencil className="size-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void deletePrice(item)}
                                disabled={deletingId === item.id}
                                aria-label={`Delete ${categoryName(item.category)} price`}
                                className="inline-flex size-10 items-center justify-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
                              >
                                {deletingId === item.id ? (
                                  <LoaderCircle
                                    className="size-4 animate-spin"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Trash2
                                    className="size-4"
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-12 text-center">
                  <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
                    <Tags className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    No prices to display
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                    Add a buying price for a material category to get started.
                  </p>
                </div>
              )}

              {!availableCategories.length && prices.length > 0 && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Every material category has a price.
                </p>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
