"use client";

import { imageVariants } from "@/data/image-variants";

type LoaderArgs = { src: string; width: number; quality?: number };

// Every next/image on the site asks this for each width of its srcset.
// - Unsplash resizes on the fly via query parameters.
// - Local photographs have WebP copies at a few widths, made ahead of time by
//   scripts/images.mjs: the smallest copy at least as wide as asked is used.
// Anything else (a local file without copies) is served as it is.
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality || 75));
    return url.toString();
  }

  const widths = imageVariants[src];
  if (widths) {
    const w = widths.find((v) => v >= width) ?? widths[widths.length - 1];
    return `/images/_v/${src.slice("/images/".length).replace(/\.[^.]+$/, "")}-${w}.webp`;
  }

  return src;
}
