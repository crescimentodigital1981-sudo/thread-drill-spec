import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
