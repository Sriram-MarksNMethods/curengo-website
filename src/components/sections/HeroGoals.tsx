"use client";

// The "What do you want to solve today?" goal cards under the hero headline.
// Three panels side by side; the chosen one grows wide and turns white, the others narrow to their icon and label.
// network.js wires every `.goal` link: the first click re-arranges the network (it toggles data-chosen and sends a
// "hero:goal" event), the second click follows the link.
import Link from "next/link";
import { useEffect, useState } from "react";
import { ICONS } from "../hero/network-data";

type IntentKey = "RMIS" | "PARTNER" | "PATIENT";
const GOALS: { intent: IntentKey; text: string; short: string; href: string; icon: string | null }[] = [
  { intent: "RMIS", text: "I want to digitise my rehabilitation centre", short: "RMIS", href: "/#platform", icon: null },
  { intent: "PARTNER", text: "I want to refer patients and follow their recovery", short: "PARTNER APP", href: "/#apps", icon: "partner" },
  { intent: "PATIENT", text: "I want to continue my recovery at home", short: "PATIENT APP", href: "/#apps", icon: "patient" },
];

/** A role icon from the network (the Curengo mark when there is none) */
function RoleIcon({ id, className = "" }: { id: string | null; className?: string }) {
  if (!id) return <span aria-hidden="true" className={`hubmark-sm block ${className}`} />;
  return <span aria-hidden="true" className={`block [&>svg]:size-full ${className}`} dangerouslySetInnerHTML={{ __html: (ICONS as Record<string, string>)[id] }} />;
}

/** Which goal is chosen, from network.js */
function useChosen() {
  const [goal, setGoal] = useState<IntentKey | null>(null);
  useEffect(() => {
    const on = (e: Event) => setGoal((e as CustomEvent<IntentKey | null>).detail);
    document.addEventListener("hero:goal", on);
    return () => document.removeEventListener("hero:goal", on);
  }, []);
  return goal;
}

/** Round purple arrow button on the chosen panel: click again to open */
function ArrowDot() {
  return (
    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-purple text-white">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-4">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </span>
  );
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export default function HeroGoals() {
  const goal = useChosen();
  return (
    <div className="mt-11 min-[901px]:[@media(max-height:820px)]:mt-6 flex flex-col items-center gap-3 max-[900px]:mt-6 max-[900px]:w-full max-[900px]:max-w-lg max-[900px]:self-center max-[900px]:items-stretch min-[901px]:[@media(max-height:620px)]:mt-[1.125rem]">
      <p className="mb-1 text-base font-semibold tracking-[0.01em] text-accent">What do you want to solve today?</p>
      <nav aria-label="What you need" className="flex h-44 min-[901px]:[@media(max-height:820px)]:h-32 w-[min(48rem,100%)] gap-3 max-[900px]:h-auto max-[900px]:flex-col">
        {GOALS.map((g) => {
          const on = goal === g.intent,
            other = goal !== null && !on;
          return (
            <Link
              key={g.intent}
              href={g.href}
              data-intent={g.intent}
              className={`goal group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border p-5 text-left no-underline transition-[flex-grow,background-color,border-color] duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] max-[900px]:gap-4 ${
                on ? "grow-[2.6] border-white bg-white" : other ? "grow-[0.7] border-white/20 bg-white/6 hover:bg-white/10" : "grow border-white/20 bg-white/6 hover:bg-white/10"
              } basis-0 min-[901px]:[@media(max-height:820px)]:p-4 max-[900px]:basis-auto max-[900px]:grow-0 max-[900px]:gap-3 max-[900px]:p-4 ${focus}`}
            >
              <span className="flex items-center gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${on ? "bg-brand-purple text-white" : "bg-white/12 text-white"}`}>
                  <RoleIcon id={g.icon} className="size-6" />
                </span>
                <span className={`truncate text-xs font-semibold tracking-[0.06em] transition-[color,opacity] duration-500 ${on ? "text-brand-purple" : "text-white/80"} ${other ? "opacity-0 max-[900px]:opacity-100" : ""}`}>{g.short}</span>
              </span>
              <span className={`flex items-end justify-between gap-4 transition-opacity duration-300 ${other ? "opacity-0 max-[900px]:opacity-100" : "opacity-100"}`}>
                <span className={`leading-snug font-medium transition-colors duration-500 ${on ? "max-w-[22rem] text-[1.375rem] min-[901px]:[@media(max-height:820px)]:text-lg text-brand-purple" : "text-[1.0625rem] text-white"}`}>{g.text}</span>
                {on && <ArrowDot />}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
