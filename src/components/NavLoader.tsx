"use client";

// Shows the page loader (PageLoader.tsx) again when moving between pages with
// in-site links. Next.js swaps pages without a full reload, so the load-time
// loader would otherwise only appear on the first visit or a refresh.

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const MIN_VISIBLE_MS = 1200;
const MAX_VISIBLE_MS = 6000;

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

export default function NavLoader() {
  const pathname = usePathname();
  const startedAt = useRef<number | null>(null);
  const safety = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const root = document.documentElement;
    const stop = () => {
      startedAt.current = null;
      clearTimeout(safety.current);
      root.removeAttribute("data-navigating");
    };

    // Capture phase: runs before next/link's own click handler.
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || !a.href || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (normalize(url.pathname) === normalize(location.pathname)) return;

      startedAt.current = Date.now();
      root.setAttribute("data-navigating", "");
      clearTimeout(safety.current);
      safety.current = setTimeout(stop, MAX_VISIBLE_MS);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(safety.current);
    };
  }, []);

  // The new page has rendered: lift the loader once it has shown long enough.
  useEffect(() => {
    if (startedAt.current === null) return;
    const wait = Math.max(0, MIN_VISIBLE_MS - (Date.now() - startedAt.current));
    const t = setTimeout(() => {
      startedAt.current = null;
      clearTimeout(safety.current);
      document.documentElement.removeAttribute("data-navigating");
    }, wait);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
