"use client";

// Home hero: the care network around the headline (engine in ../hero/network.js).
// Short desktop screens (≤ 820px tall, e.g. laptops at 125% zoom): smaller logo, tighter spacing, shorter goal panels
// and smaller network icons, so the whole hero still fits one screen and the network has room to re-arrange.
// Clicking a goal card (HeroGoals.tsx) re-arranges the network to show that route; clicking it again opens the matching section.
import Image from "next/image";
import { useEffect } from "react";
import HeroGoals from "./HeroGoals";
import { startNetwork } from "../hero/network";

export default function Hero() {
  useEffect(() => startNetwork(), []);

  return (
    <div id="curtain" aria-label="Curengo" className="hero-home relative flex min-h-svh flex-col overflow-hidden bg-page bg-(image:--hero-wash) pt-(--topbar)">
      <section
        id="hero"
        className="relative transition-opacity duration-500 [.js_&:not([data-ready])]:max-[900px]:opacity-0 [.js_&:not([data-ready])]:max-[900px]:animate-[hero-show_0.5s_2.5s_forwards] flex flex-[1_0_auto] flex-col items-center justify-center px-[max(1.5rem,env(safe-area-inset-right,0px))] pt-[clamp(1rem,4vh,3rem)] pb-[clamp(1.5rem,6vh,4rem)] max-[900px]:justify-start max-[900px]:pt-2 max-[900px]:pb-14"
      >
        <div className="web" id="web">
          <canvas id="cv" aria-hidden="true" />
          <nav id="nodes" aria-label="Who takes part in care" />
        </div>

        {/* narrow screens: the network fills the first screen on this stage (capped at 1.6x the width on tall phones),
            with the headline in its middle (laid out by network.js) */}
        <div id="webStage" aria-hidden="true" className="relative z-0 hidden h-[min(calc(100svh_-_var(--topbar)_-_1rem),160vw)] w-full max-w-md shrink-0 max-[900px]:block" />

        <div id="copy" className="relative z-1 flex max-w-208 flex-col items-center gap-5 text-center min-[901px]:[@media(max-height:820px)]:gap-3.5 max-[900px]:w-full max-[900px]:gap-4 min-[901px]:[@media(max-height:720px)]:gap-3.5 min-[901px]:[@media(max-height:620px)]:gap-2.5">
          <p className="flex flex-col items-center max-[900px]:hidden">
            <Image src="/brand/curengo-logo.png" alt="Curengo" width={720} height={267} loading="eager" className="hidden h-[clamp(2.75rem,1.9rem+3.4vw,4rem)] min-[901px]:[@media(max-height:820px)]:h-12 w-auto max-[900px]:hidden! min-[901px]:[@media(max-height:620px)]:h-9" />
            <Image src="/brand/curengo-logo-reverse.png" alt="" width={360} height={124} loading="eager" className="block h-[clamp(2.75rem,1.9rem+3.4vw,4rem)] min-[901px]:[@media(max-height:820px)]:h-12 w-auto max-[900px]:hidden! min-[901px]:[@media(max-height:620px)]:h-9" />
          </p>
          {/* desktop: one line under the logo, the only text inside the network. Phones: two balanced lines inside the octagon */}
          <h1 className="m-0 text-[clamp(1.375rem,1rem+1.1vw,1.75rem)] leading-[1.15] font-medium tracking-[-0.02em] text-heading min-[901px]:whitespace-nowrap max-[900px]:text-balance max-[400px]:text-[1.3125rem]">Digitizing the Continuum of Care.</h1>
          <HeroGoals />
        </div>

        <p
          id="disclaimer"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 z-1 m-0 w-[calc(100%-3rem)] -translate-x-1/2 text-center text-[0.625rem] leading-normal tracking-[0.06em] text-faint uppercase opacity-0 transition-opacity duration-400 data-on:opacity-100"
        >
          Illustrative representation only. Actual workflows, care teams and participants may vary by centre.
        </p>
      </section>
    </div>
  );
}
