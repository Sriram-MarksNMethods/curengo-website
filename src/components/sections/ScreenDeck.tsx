"use client";

// The real Curengo app screens: their names listed on the left (the client's order), a deck of the screenshots on the
// right, standing in 3D (the cards behind sit further back and higher). Every few seconds the front card swings out to
// the left, passes behind the stack and settles at the back while the rest move forward, all in one movement.
// "Previous" plays it in reverse: the card at the back swings out to the right and comes round to the front.
// Paused while hovered or off screen; pick a name or use the arrows. The swing runs on the Web Animations API (swing()).
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export type Screen = { caption: string; src?: string };

const STEP_MS = 2000; // time on each card
const MOVE_MS = 900; // one shuffle
const SHOWN = 4; // depth of the visible stack (cards further back share the last slot)
const LIFT = 1.1; // rem each card behind sits higher
const PUSH = 70; // px each card behind sits further back

/** where a card rests at a given depth (0 = front) */
const slot = (depth: number) => `translate3d(0, ${-depth * LIFT}rem, ${-depth * PUSH}px)`;
const EASE = "cubic-bezier(0.45, 0, 0.2, 1)";

/** the swing: next = front -> out to the left -> behind the stack -> back slot; prev = the same path reversed on the right */
function swing(el: HTMLElement, dir: "next" | "prev", done: () => void) {
  const front = { transform: slot(0), zIndex: 100 };
  const back = { transform: slot(SHOWN - 1), zIndex: 0 };
  const side = dir === "next" ? -62 : 62, turn = dir === "next" ? 16 : -16;
  const outFront = { transform: `translate3d(${side}%, -0.4rem, -60px) rotateY(${turn}deg)`, zIndex: 100 };
  const outBehind = { transform: `translate3d(${side}%, -1.6rem, -180px) rotateY(${turn}deg)`, zIndex: 0 };
  const path = dir === "next" ? [front, { ...outFront, offset: 0.45 }, { ...outBehind, offset: 0.55 }, back] : [back, { ...outBehind, offset: 0.45 }, { ...outFront, offset: 0.55 }, front];
  el.animate(path, { duration: MOVE_MS, easing: EASE }).finished.then(done, done);
}

export default function ScreenDeck({ screens }: { screens: Screen[] }) {
  const n = screens.length;
  const [front, setFront] = useState(0);
  const [moving, setMoving] = useState(-1); // the card that is swinging (-1: none)
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [hover, setHover] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // next: the front card swings to the back; prev: the back card swings to the front
  const play = (card: number, dir: "next" | "prev") => {
    const el = cards.current[card];
    if (!el || reduced()) return;
    setMoving(card);
    swing(el, dir, () => setMoving(-1));
  };
  const busy = moving !== -1;
  const next = () => {
    if (busy) return;
    play(front, "next");
    setFront((f) => (f + 1) % n);
  };
  const prev = () => {
    if (busy) return;
    const card = (front - 1 + n) % n;
    play(card, "prev");
    setFront(card);
  };
  const go = (i: number) => !busy && setFront(i);

  useEffect(() => {
    if (!onScreen || hover || busy || reduced()) return;
    const t = setTimeout(next, STEP_MS);
    return () => clearTimeout(t);
  });

  return (
    <div
      ref={box}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="grid grid-cols-[minmax(0,17rem)_minmax(0,1fr)] items-start gap-[clamp(2rem,4vw,4rem)] max-[960px]:grid-cols-1"
    >
      {/* the screens, in order; the one in front is highlighted (phones: the caption under the deck does this job) */}
      <ol className="grid border-l border-line max-[960px]:hidden">
        {screens.map((s, i) => (
          <li key={s.caption}>
            <button
              type="button"
              onClick={() => go(i)}
              aria-current={i === front || undefined}
              className={`relative -ml-px w-full cursor-pointer border-l-2 py-1.5 pl-4 text-left text-[0.9375rem] leading-snug transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                i === front ? "border-accent font-semibold text-accent" : "border-transparent text-muted hover:text-heading"
              }`}
            >
              {s.caption}
            </button>
          </li>
        ))}
      </ol>
      <div>
        {/* the deck, centred in its column; room above it for the cards standing behind */}
        <div className="relative mx-auto aspect-[2/1] w-[82%] max-[560px]:w-[88%]" style={{ marginTop: `${(SHOWN - 1) * 1.1}rem`, perspective: "1400px" }}>
          {screens.map((s, i) => {
            const pos = (i - front + n) % n; // 0 = front
            const depth = Math.min(pos, SHOWN - 1);
            return (
              <figure
                key={s.caption}
                aria-hidden={pos !== 0}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className="absolute inset-0 m-0 overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_50px_-24px_rgba(23,19,61,0.45)] transition-transform ease-[cubic-bezier(0.45,0,0.2,1)]"
                style={{
                  zIndex: n - pos,
                  transitionDuration: `${MOVE_MS}ms`,
                  transform: depth === 0 ? "none" : slot(depth), // the front card is not in a 3D layer, so its text stays crisp
                  // only the visible stack (and a swinging card) is drawn: keeps the deck light
                  visibility: pos < SHOWN || moving === i ? "visible" : "hidden",
                }}
              >
                {/* browser-style bar */}
                <div className="flex h-8 items-center gap-1.5 border-b border-black/8 bg-[#f6f5fb] px-3">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="size-2.5 rounded-full bg-black/12" />
                  ))}
                  <span className="ml-2 truncate text-xs text-black/45">Curengo · {s.caption}</span>
                </div>
                <div className="relative h-[calc(100%-2rem)] bg-white">
                  {s.src ? (
                    <Image src={s.src} alt={`Curengo app: ${s.caption}`} fill unoptimized className="object-cover object-left-top" /> /* unoptimized: served as-is, no second compression, stays sharp */
                  ) : (
                    // TODO: the real screenshot from Curengo (public/screens/)
                    <div className="grid h-full place-items-center p-6 text-center text-sm text-black/40">[Screenshot: {s.caption}]</div>
                  )}
                </div>
                {/* cards further back are a little darker (an overlay's opacity, cheaper to animate than a filter) */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#17133d] transition-opacity duration-700" style={{ opacity: depth * 0.06 }} />
              </figure>
            );
          })}
        </div>

        {/* caption + arrows */}
        <div className="mx-auto mt-6 flex w-[82%] items-center justify-between gap-4 max-[560px]:w-[88%]">
          <p aria-live={hover ? "polite" : "off"} className="text-[1.0625rem] font-semibold text-heading">
            <span className="mr-3 text-sm font-medium text-faint tabular-nums">
              {String(front + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            {screens[front].caption}
          </p>
          <div className="flex shrink-0 gap-2">
            <Arrow label="Previous screen" onClick={prev} d="M19 12H5M11 6l-6 6 6 6" />
            <Arrow label="Next screen" onClick={next} d="M5 12h14M13 6l6 6-6 6" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Arrow({ label, onClick, d }: { label: string; onClick: () => void; d: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="cta-soft grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-surface text-heading transition-colors hover:border-accent-line hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
        <path d={d} />
      </svg>
    </button>
  );
}
