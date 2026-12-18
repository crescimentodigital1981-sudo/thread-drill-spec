"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export interface ThreadSpec {
  slug: string;
  threadSize: string;
  system: string;
  tapDrill: string;
  tapDrillInches: string;
  tapDrillMm: string;
  clearanceDrillNormal: string;
  clearanceDrillClose: string;
  engagementTarget: string;
  summary: string;
  guideNotes: string[];
  amazonSearchTerm: string;
}

export type FinderSpec = Omit<
  ThreadSpec,
  "summary" | "guideNotes" | "amazonSearchTerm" | "engagementTarget"
>;

const PAGE_SIZE = 24;

interface ThreadFinderProps {
  specs: FinderSpec[];
}

export default function ThreadFinder({ specs }: ThreadFinderProps) {
  const [query, setQuery] = useState("");
  const [systemFilter, setSystemFilter] = useState("ALL");
  const [limit, setLimit] = useState(PAGE_SIZE);

  const systems = useMemo(() => {
    const unique = Array.from(new Set(specs.map((item) => item.system)));
    return ["ALL", ...unique];
  }, [specs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return specs.filter((item) => {
      const matchesSystem =
        systemFilter === "ALL" || item.system === systemFilter;
      if (!matchesSystem) return false;
      if (!q) return true;
      return (
        item.threadSize.toLowerCase().includes(q) ||
        item.tapDrill.toLowerCase().includes(q) ||
        item.tapDrillInches.toLowerCase().includes(q) ||
        item.tapDrillMm.toLowerCase().includes(q) ||
        item.system.toLowerCase().includes(q)
      );
    });
  }, [specs, query, systemFilter]);

  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="md:col-span-2">
            <label
              htmlFor="thread-search"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Search thread, tap drill, inches, or mm
            </label>
            <input
              id="thread-search"
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              placeholder="e.g. 1/4-20, M6, #7, 5.11 mm, NPT..."
              className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="system-filter"
              className="mb-1.5 block text-sm font-medium text-slate-700"
            >
              Thread standard
            </label>
            <select
              id="system-filter"
              value={systemFilter}
              onChange={(e) => {
                setSystemFilter(e.target.value);
                setLimit(PAGE_SIZE);
              }}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {systems.map((sys) => (
                <option key={sys} value={sys}>
                  {sys === "ALL" ? "All standards" : sys}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.slice(0, limit).map((item) => (
          <article
            key={item.slug}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    {item.system}
                  </span>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {item.threadSize}
                  </h2>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wide text-slate-500">
                    Recommended Tap Drill
                  </p>
                  <p className="text-lg font-semibold text-blue-700">
                    {item.tapDrill}
                  </p>
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-lg bg-slate-50 p-3 text-sm">
                <div>
                  <dt className="text-xs text-slate-500">Drill Diameter (in)</dt>
                  <dd className="font-semibold text-slate-900">
                    {item.tapDrillInches}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Drill Diameter (mm)</dt>
                  <dd className="font-semibold text-slate-900">
                    {item.tapDrillMm}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Clearance (Normal)</dt>
                  <dd className="font-medium text-slate-800">
                    {item.clearanceDrillNormal}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-slate-500">Clearance (Close)</dt>
                  <dd className="font-medium text-slate-800">
                    {item.clearanceDrillClose}
                  </dd>
                </div>
              </dl>

            </div>

            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
              <Link
                href={`/threads/${item.slug}`}
                className="text-sm font-semibold text-blue-700 hover:underline"
              >
                View full spec &amp; shop tips →
              </Link>
            </div>
          </article>
        ))}
      </div>

      {filtered.length > limit && (
        <button
          type="button"
          onClick={() => setLimit(limit + PAGE_SIZE)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-slate-50"
        >
          Show more ({filtered.length - limit} left)
        </button>
      )}

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No matching thread specifications found. Try clearing your search or
          switching standards.
        </div>
      )}
    </section>
  );
}
