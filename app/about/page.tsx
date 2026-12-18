import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About — ThreadDrillSpec",
  description:
    "Learn about ThreadDrillSpec (threaddrillguide.com), our tap drill charts, clearance hole reference data, and workshop guidelines.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to Tap Drill Finder
        </Link>
      </div>

      <article className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          About ThreadDrillSpec
        </h1>

        <p>
          <strong>ThreadDrillSpec</strong> (<code>threaddrillguide.com</code>)
          is a fast, no-clutter technical reference built for machinists,
          mechanics, fabricators, engineers, and DIY builders who need accurate
          tap drill and clearance hole sizes without digging through slow PDF
          charts.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          What You Will Find Here
        </h2>
        <p>
          Our database covers more than 350 thread specifications across major
          international and specialty fastener standards, including Unified
          National (UNC, UNF, UNEF, UNS, Constant Pitch), ISO Metric (Coarse,
          Fine, Extra Fine, Miniature, Optical), Pipe Threads (NPT, NPTF, NPSM,
          BSPP, BSPT), British standards (BSW, BSF, BA, BSCY), PG conduit, and
          ACME lead screws.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Practical Workshop Data
        </h2>
        <p>
          Every specification page lists the recommended tap drill bit, exact
          decimal inch and millimeter equivalents, normal and close clearance
          hole diameters, target thread engagement, and practical workshop notes
          to help prevent broken taps and stripped threads.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Questions or Corrections
        </h2>
        <p>
          We continuously review our tables for clarity and accuracy. If you
          spot a typo, want to suggest a missing thread standard, or have a
          general question, please reach out through our{" "}
          <Link
            href="/contact"
            className="font-semibold text-blue-700 hover:underline"
          >
            Contact page
          </Link>
          .
        </p>
      </article>
    </main>
  );
}
