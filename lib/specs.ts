import fs from "fs";
import path from "path";
import type { ThreadSpec } from "@/components/ThreadFinder";

let cachedSpecs: ThreadSpec[] | null = null;

export function getAllSpecs(): ThreadSpec[] {
  if (cachedSpecs) {
    return cachedSpecs;
  }

  const dataDir = path.join(process.cwd(), "data");
  const files = fs
    .readdirSync(dataDir)
    .filter((file) => file.endsWith(".json"))
    .sort((a, b) => {
      if (a === "specs.json") return -1;
      if (b === "specs.json") return 1;
      return a.localeCompare(b);
    });

  const allSpecs: ThreadSpec[] = [];
  const seenSlugs = new Set<string>();

  for (const file of files) {
    const filePath = path.join(dataDir, file);
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw) as ThreadSpec[];

    if (Array.isArray(parsed)) {
      for (const item of parsed) {
        if (item?.slug && !seenSlugs.has(item.slug)) {
          seenSlugs.add(item.slug);
          allSpecs.push(item);
        }
      }
    }
  }

  cachedSpecs = allSpecs;
  return allSpecs;
}

export function getSpecBySlug(slug: string): ThreadSpec | undefined {
  return getAllSpecs().find((item) => item.slug === slug);
}

/**
 * Some thread sizes have two pages. The first one loaded is the main page:
 * the other stays online but points to it as canonical.
 */
export function getCanonicalSlug(spec: ThreadSpec): string {
  const key = spec.threadSize.toLowerCase();
  return (
    getAllSpecs().find((item) => item.threadSize.toLowerCase() === key)?.slug ??
    spec.slug
  );
}

export function getPrimarySpecs(): ThreadSpec[] {
  return getAllSpecs().filter((item) => getCanonicalSlug(item) === item.slug);
}
