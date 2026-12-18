import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy-policy" },
  title: "Privacy Policy — ThreadDrillSpec",
  description: "Privacy Policy and cookie disclosure for ThreadDrillSpec.",
};

export default function PrivacyPolicyPage() {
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
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last updated: December 2026</p>

        <p>
          ThreadDrillSpec (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;)
          operates as an informational reference tool for tap drill sizes,
          clearance holes, and fastener specifications. We do not require user
          registration, login credentials, or personal account creation to use
          this website.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Log Files &amp; Analytics
        </h2>
        <p>
          Like most standard websites, our hosting provider (Cloudflare Pages)
          and analytics services may collect non-personally identifiable
          technical data such as browser type, device type, referring pages, and
          approximate geographic region to maintain site security and
          performance.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Cookies, Advertising &amp; Affiliate Links
        </h2>
        <p>
          Third-party vendors, including Google AdSense and the Amazon
          Associates Program, may use cookies or web beacons to serve relevant
          advertisements and track qualifying referrals when you click outbound
          links to retail partners such as Amazon.com. You can disable cookies
          at any time through your individual browser settings.
        </p>

        <h2 className="text-base font-bold text-slate-900">
          Third-Party Websites
        </h2>
        <p>
          Our pages contain links to external retailers and reference resources.
          We are not responsible for the privacy practices or content of
          third-party sites once you leave ThreadDrillSpec.
        </p>
      </article>
    </main>
  );
}
