import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of Use — ThreadDrillSpec",
  description: "Terms of Use and technical disclaimer for ThreadDrillSpec.",
};

export default function TermsOfUsePage() {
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
          Terms of Use
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <p>
          By accessing and using ThreadDrillSpec, you agree to comply with and
          be bound by these Terms of Use. If you do not agree with any part of
          these terms, please discontinue use of the website.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Informational &amp; Workshop Disclaimer
        </h2>
        <p>
          All tap drill sizes, clearance hole dimensions, thread pitches, and
          engagement percentages provided on ThreadDrillSpec are compiled for
          general workshop and informational reference only. Material hardness,
          hole depth, lubrication, and cutting tool geometry can affect actual
          machining results. Always verify critical tolerances and follow
          proper workshop safety procedures before drilling or tapping
          components.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Intellectual Property
        </h2>
        <p>
          The layout, interactive tools, compilations, and written notes on
          ThreadDrillSpec are protected by applicable copyright and intellectual
          property laws. You may use the reference charts for personal or
          commercial shop work, but automated scraping or bulk republication of
          the database is prohibited.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Limitation of Liability
        </h2>
        <p>
          ThreadDrillSpec is provided on an &quot;as is&quot; basis without
          warranties of any kind. We shall not be held liable for damaged
          workpieces, broken taps, tool wear, or indirect damages resulting from
          the use of information on this site.
        </p>
      </article>
    </main>
  );
}
