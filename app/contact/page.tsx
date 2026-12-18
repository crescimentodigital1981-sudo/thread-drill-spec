import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact — ThreadDrillSpec",
  description:
    "Contact ThreadDrillSpec (threaddrillguide.com) for data corrections, missing thread standards, or general inquiries.",
};

export default function ContactPage() {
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
          Contact Us
        </h1>

        <p>
          Have a question about a tap drill size, spotted a typo in our charts,
          or want to request a thread standard that isn&apos;t listed yet? We
          would love to hear from you.
        </p>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-base font-bold text-slate-900">Email</h2>
          <p className="mt-1 text-slate-600">
            For corrections, suggestions, or general inquiries, send us an email
            at:
          </p>
          <p className="mt-3">
            <a
              href="mailto:threaddrillguide@gmail.com"
              className="text-base font-semibold text-blue-700 hover:underline"
            >
              threaddrillguide@gmail.com
            </a>
          </p>
        </div>

        <h2 className="text-base font-bold text-slate-900">
          Reporting a Chart Correction
        </h2>
        <p>
          If you are reporting a technical discrepancy, please include the
          thread size (for example, <code>1/4-20 UNC</code> or{" "}
          <code>M8 x 1.25</code>) and the page URL so we can review and update
          it quickly.
        </p>
      </article>
    </main>
  );
}
