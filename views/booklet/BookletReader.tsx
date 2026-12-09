"use client";

import { useEffect, useRef } from "react";
import type { Locale } from "@/lib/locale";
import { initializeBooklet } from "./reader";

export function BookletReader({
  locale,
  markup,
}: {
  locale: Locale;
  markup: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    const chapter = /^#chapter-([1-9])$/.exec(window.location.hash);
    return initializeBooklet(
      root.current,
      locale,
      chapter ? Number(chapter[1]) - 1 : 0,
    );
  }, [locale, markup]);

  // Both editions are reviewed static markup bundled with the site.
  return (
    <div
      id="sales-booklet"
      ref={root}
      dangerouslySetInnerHTML={{ __html: markup }}
    />
  );
}
