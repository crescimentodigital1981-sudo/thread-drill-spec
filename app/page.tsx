import ThreadFinder, { type ThreadSpec } from "@/components/ThreadFinder";
import specsData from "@/data/specs.json";

const specs = specsData as ThreadSpec[];

export default function HomePage() {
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

      <ThreadFinder specs={specs} />
    </main>
  );
}
