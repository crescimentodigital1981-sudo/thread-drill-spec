import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/affiliate-disclosure" },
  title: "Affiliate Disclosure — ThreadDrillSpec",
  description:
    "Amazon Associates and affiliate link disclosure for ThreadDrillSpec.",
};

export default function AffiliateDisclosurePage() {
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
          Affiliate Disclosure
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <p className="rounded-xl border border-blue-100 bg-blue-50 p-4 font-medium text-blue-950">
          As an Amazon Associate I earn from qualifying purchases.
        </p>

        <p>
          ThreadDrillSpec participates in the Amazon Services LLC Associates
          Program, an affiliate advertising program designed to provide a means
          for sites to earn advertising fees by advertising and linking to
          Amazon.com.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          How Affiliate Links Work
        </h2>
        <p>
          On our thread specification and tap drill pages, we provide convenient
          search links to help you locate matching drill bits, taps, and
          fasteners on Amazon.com. When you click one of these links and make a
          qualifying purchase, we may receive a small referral commission at no
          additional cost to you.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Editorial Independence
        </h2>
        <p>
          Our tap drill sizes, clearance hole charts, and machining notes are
          based on standard ASME/ANSI and ISO metric fastener tables.
          Affiliate partnerships never influence the technical specifications
          or drill recommendations displayed on this site.
        </p>
      </article>
    </main>
  );
}
