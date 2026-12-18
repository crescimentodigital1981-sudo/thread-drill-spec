import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://threaddrillguide.com"),
  title: "ThreadDrillSpec — Tap Drill, Clearance & Screw Size Reference",
  description:
    "Interactive tap drill size finder, clearance hole reference, and inch-to-metric fastener specs for workshops and DIYers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <div className="flex-1">{children}</div>

        <footer className="mt-12 border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-8 text-center text-xs text-slate-600">
            <nav className="mb-4 flex flex-wrap justify-center gap-6 font-medium text-slate-700">
              <Link href="/" className="hover:text-blue-700 hover:underline">
                Tap Drill Finder
              </Link>
              <Link
                href="/about"
                className="hover:text-blue-700 hover:underline"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="hover:text-blue-700 hover:underline"
              >
                Contact
              </Link>
              <Link
                href="/privacy-policy"
                className="hover:text-blue-700 hover:underline"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="hover:text-blue-700 hover:underline"
              >
                Terms of Use
              </Link>
              <Link
                href="/affiliate-disclosure"
                className="hover:text-blue-700 hover:underline"
              >
                Affiliate Disclosure
              </Link>
            </nav>

            <p className="mb-2 font-medium text-slate-700">
              As an Amazon Associate I earn from qualifying purchases.
            </p>
            <p className="text-slate-500">
              © {new Date().getFullYear()} ThreadDrillSpec. Reference data for
              informational and workshop guidance only.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
