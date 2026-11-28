"use client";

// Smooth scrolling (Lenis) for the whole site.
//  - every page change starts at the top (or at #section when the link has one)
//  - a refresh keeps you where you were (the position is saved as the page unloads)
//  - in-page links (#platform ...) glide to their section, just below the sticky header
//  - the Curengo logo glides back to the top when you are already on the home page
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// where a section should land: its top, just below the sticky header
const SAVED = "curengo-scroll:"; // + pathname: scroll position saved for a refresh (sessionStorage)
const topOf = (el: HTMLElement) => Math.round(el.getBoundingClientRect().top + window.scrollY - (document.getElementById("siteBar")?.offsetHeight ?? 0));

export default function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const firstLoad = useRef(true);

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce ? null : new Lenis({ lerp: 0.075, smoothWheel: true });
    lenisRef.current = lenis;
    let raf = 0;
    const loop = (t: number) => {
      lenis?.raf(t);
      raf = requestAnimationFrame(loop);
    };
    if (lenis) raf = requestAnimationFrame(loop);

    const glideTo = (y: number) => (lenis ? lenis.scrollTo(y, { duration: 1.2 }) : window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" }));

    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
      // a hero goal card's first click (mouse, wide screens) only re-arranges the network (network.js): leave it alone
      const touchy = matchMedia("(pointer: coarse)").matches || matchMedia("(max-width: 900px)").matches;
      if (a.classList.contains("goal") && !a.hasAttribute("data-chosen") && !touchy) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      if (a.hasAttribute("data-home") || (!url.hash && url.pathname === "/")) {
        e.preventDefault();
        glideTo(0);
        return;
      }
      if (!url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      e.stopPropagation(); // Next's link handler would add #section to the address; we scroll ourselves and keep it clean
      glideTo(topOf(el));
    };
    document.addEventListener("click", onClick, true); // capture: runs before Next's link handler

    // remember the position when the page unloads, so a refresh can put the visitor back there
    const save = () => {
      try {
        sessionStorage.setItem(SAVED + location.pathname, String(Math.round(window.scrollY)));
      } catch {
        /* private mode: a refresh starts at the top */
      }
    };
    window.addEventListener("pagehide", save);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("pagehide", save);
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // new page: start at the top, or at the #section the link pointed to (e.g. About -> /#platform).
  // A refresh goes back to where the visitor was.
  useEffect(() => {
    const lenis = lenisRef.current;
    let saved: number | null = null;
    if (firstLoad.current) {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      try {
        const v = sessionStorage.getItem(SAVED + location.pathname);
        if (nav?.type === "reload" && v !== null) saved = Number(v);
      } catch {
        /* private mode */
      }
    }
    const land = () => {
      const id = location.hash.slice(1);
      const el = id ? document.getElementById(decodeURIComponent(id)) : null;
      const top = saved ?? (el ? topOf(el) : 0);
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo(0, top);
    };
    land();
    const late = window.setTimeout(() => {
      land(); // after images and fonts settle
      firstLoad.current = false; // (set here, not above: React runs this effect twice in development)
      // then drop the #section from the address, so a refresh starts at the top instead of jumping down again
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    }, 80);
    return () => clearTimeout(late);
  }, [pathname]);

  return null;
}
