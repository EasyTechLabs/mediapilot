import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/** Per-page metadata with a self-referencing canonical URL and matching Open Graph data. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      url: `${SITE.url}${path === "/" ? "" : path}`,
      title: `${title} · ${SITE.name}`,
      description,
    },
  };
}
