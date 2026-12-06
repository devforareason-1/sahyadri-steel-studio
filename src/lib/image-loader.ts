"use client";

import { imageVariants } from "@/data/image-variants";

const MAX_REMOTE_WIDTH = 2400;

type LoaderArgs = { src: string; width: number; quality?: number };

// Every next/image on the site asks this for each width of its srcset.
// - Unsplash resizes on the fly via query parameters.
// - Local photographs have WebP copies at a few widths, made ahead of time by
//   scripts/images.mjs: the smallest copy at least as wide as asked is used.
// Anything else (a local file without copies) is served as it is.
export default function imageLoader({ src, width, quality }: LoaderArgs) {
  if (src.startsWith("https://images.unsplash.com")) {
    const url = new URL(src);
    // No photo here needs more than 2400px: the hero's full-screen frame is
    // far wider than a phone, so an uncapped request would fetch 3840px.
    url.searchParams.set("w", String(Math.min(width, MAX_REMOTE_WIDTH)));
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
