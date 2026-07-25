"use client";

import { useEffect, useState } from "react";

/**
 * True below Tailwind's `sm` breakpoint. Stays false during SSR and the
 * first paint, so components using it must render the wide layout by
 * default and narrow down on hydration.
 */
export function useNarrow(query = "(max-width: 640px)"): boolean {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(query);
    const apply = () => setNarrow(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [query]);

  return narrow;
}
