import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllSpecs, getCanonicalSlug } from "@/lib/specs";
import type { ThreadSpec } from "@/components/ThreadFinder";

const specs: ThreadSpec[] = getAllSpecs();

export function generateStaticParams() {
  return specs.map((item) => ({
    slug: item.slug,
  }));
}

interface ThreadPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ThreadPageProps): Promise<Metadata> {
  const { slug } = await params;
  const spec = specs.find((item) => item.slug === slug);
  if (!spec) return {};

  return {
    title: `${spec.threadSize} Tap Drill Size: ${spec.tapDrill}`,
    description: `${spec.threadSize} tap drill: ${spec.tapDrill} (${spec.tapDrillInches}, ${spec.tapDrillMm}). Normal clearance hole: ${spec.clearanceDrillNormal}. Close fit: ${spec.clearanceDrillClose}.`,
    alternates: { canonical: `/threads/${getCanonicalSlug(spec)}` },
  };
}

export default async function ThreadDetailPage({ params }: ThreadPageProps) {
  const { slug } = await params;
  const spec = specs.find((item) => item.slug === slug);

  if (!spec) {
    notFound();
  }

  const amazonUrl = `https://www.amazon.com/s?k=${encodeURIComponent(
    spec.amazonSearchTerm
  )}&tag=canibringthis-20`;

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6">
        <Link
          href="/"
          className="text-sm font-semibold text-blue-700 hover:underline"
        >
          ← Back to Tap Drill Finder
        </Link>
      </div>

      <article className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="border-b border-slate-100 pb-6">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {spec.system}
          </span>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            {spec.threadSize} Tap Drill Size &amp; Clearance Chart
          </h1>
          <p className="mt-3 text-base text-slate-600">{spec.summary}</p>
        </header>

        <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-blue-50 p-4">
            <dt className="text-xs font-medium uppercase text-blue-800">
              Recommended Tap Drill
            </dt>
            <dd className="mt-1 text-xl font-bold text-blue-950">
              {spec.tapDrill}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase text-slate-500">
              Decimal Inches
            </dt>
            <dd className="mt-1 text-xl font-bold text-slate-900">
              {spec.tapDrillInches}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase text-slate-500">
              Metric Equivalent
            </dt>
            <dd className="mt-1 text-xl font-bold text-slate-900">
              {spec.tapDrillMm}
            </dd>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <dt className="text-xs font-medium uppercase text-slate-500">
              Engagement Target
            </dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">
              {spec.engagementTarget}
            </dd>
          </div>
        </dl>

        <section className="grid gap-4 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Normal Clearance Hole
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              {spec.clearanceDrillNormal}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Close Clearance Hole
            </h2>
            <p className="mt-1 text-sm text-slate-700">
              {spec.clearanceDrillClose}
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">
            Workshop &amp; Tapping Notes
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-slate-700">
            {spec.guideNotes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <p className="text-xs text-slate-500">
            Looking for taps and drill bits for {spec.threadSize}?
          </p>
          <a
            href={amazonUrl}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Search {spec.amazonSearchTerm} on Amazon
          </a>
        </div>
      </article>
    </main>
  );
}
