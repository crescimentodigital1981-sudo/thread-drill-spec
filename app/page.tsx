import type { Metadata } from "next";
import ThreadFinder, { type FinderSpec } from "@/components/ThreadFinder";
import { getAllSpecs, getPrimarySpecs } from "@/lib/specs";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const specs = getAllSpecs();
  // Send only what the cards show. Full notes live on each thread page.
  const finderSpecs: FinderSpec[] = specs.map((s) => ({
    slug: s.slug,
    threadSize: s.threadSize,
    system: s.system,
    tapDrill: s.tapDrill,
    tapDrillInches: s.tapDrillInches,
    tapDrillMm: s.tapDrillMm,
    clearanceDrillNormal: s.clearanceDrillNormal,
    clearanceDrillClose: s.clearanceDrillClose,
  }));
  const primary = getPrimarySpecs();
  const bySystem = new Map<string, typeof specs>();
  for (const s of primary) {
    bySystem.set(s.system, [...(bySystem.get(s.system) ?? []), s]);
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="mb-8 space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
          ThreadDrillSpec
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Tap Drill, Clearance &amp; Screw Size Reference
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
          Look up tap drill sizes, inch and millimeter hole diameters, and
          clearance drill specs for UNC, ISO Metric, and NPT threads.
        </p>
      </header>

      <ThreadFinder specs={finderSpecs} />

      <section className="mt-12" aria-labelledby="all-sizes">
        <h2 id="all-sizes" className="text-xl font-bold text-slate-900">
          All {primary.length} thread sizes by standard
        </h2>
        {[...bySystem].map(([system, list]) => (
          <div key={system} className="mt-6">
            <h3 className="font-semibold text-slate-900">{system}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-blue-700">
              {list.map((s) => (
                <li key={s.slug}>
                  <a href={`/threads/${s.slug}`}>{s.threadSize}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
