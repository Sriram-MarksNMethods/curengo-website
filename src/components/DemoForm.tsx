"use client";

import { PHONE } from "@/lib/site";
import Link from "next/link";
import IntlTelInput from "@intl-tel-input/react";
import "intl-tel-input/styles";
import "./phone-input.css";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { btnPrimary } from "./ui";

// Motion: labels light up on focus, a tick draws in once a required field is valid, empty/wrong fields
// shake on submit. On send the button shrinks into a spinner, turns into a check, then a purple flood
// grows from it and the thank-you page opens underneath (the flood fades there, see ThankYou.tsx).
const field = "group relative flex flex-col gap-2";
const label = "text-sm font-semibold text-heading transition-colors duration-200 group-focus-within:text-accent";
const input =
  "peer min-h-[2.875rem] w-full rounded-lg border border-line bg-page px-3.5 py-2.5 text-base text-heading transition-[border-color,box-shadow] focus:border-accent focus:shadow-[0_0_0_3px_var(--accent-soft)] focus:outline-none user-invalid:border-[#c0392b]";

/** Tick that draws itself beside a required field once it is filled in correctly */
function Valid({ select = false }: { select?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="var(--ok)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      className={`field-tick pointer-events-none absolute bottom-[0.875rem] size-4 ${select ? "right-9" : "right-3.5"}`}>
      <path d="M5 12l5 5 9-10" pathLength="1" />
    </svg>
  );
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function DemoForm() {
  const router = useRouter();
  const button = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  // phone: flag + dial code picker (intl-tel-input, as on the Southfield landing page); we send the full +country number
  const [phone, setPhone] = useState("");
  const [phoneValid, setPhoneValid] = useState(false);
  const [phoneError, setPhoneError] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.querySelectorAll<HTMLElement>(":invalid").forEach((el) => {
        el.classList.remove("field-shake");
        void el.offsetWidth; // restart the animation
        el.classList.add("field-shake");
        el.addEventListener("animationend", () => el.classList.remove("field-shake"), { once: true });
      });
      form.reportValidity();
      return;
    }
    if (!phoneValid) {
      setPhoneError(true);
      const el = form.querySelector<HTMLElement>("#f-phone");
      el?.classList.remove("field-shake");
      void el?.offsetWidth;
      el?.classList.add("field-shake");
      el?.focus();
      return;
    }
    const data: Record<string, FormDataEntryValue> = { ...Object.fromEntries(new FormData(form)), phone }; // phone e.g. +919876543210
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const btn = button.current!;
    btn.style.width = `${btn.offsetWidth}px`; // fixed start width so it can shrink into a circle
    setState("sending");
    try {
      const [res] = await Promise.all([
        fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }),
        wait(reduce ? 0 : 900), // let the spinner be seen even when the server is quick
      ]);
      if (!res.ok) throw new Error(String(res.status));
    } catch {
      btn.style.width = "";
      setState("error");
      return;
    }
    try {
      sessionStorage.setItem("curengo-demo-name", String(data.name).trim().split(" ")[0]);
    } catch {
      /* private mode: the thank-you page falls back to a plain "Thank you" */
    }
    setState("sent");
    if (!reduce) {
      await wait(650); // the check draws in
      const r = btn.getBoundingClientRect();
      const size = Math.hypot(window.innerWidth, window.innerHeight) * 2.1;
      const flood = document.createElement("div");
      flood.className = "cta-flood";
      Object.assign(flood.style, { width: `${size}px`, height: `${size}px`, left: `${r.left + r.width / 2 - size / 2}px`, top: `${r.top + r.height / 2 - size / 2}px` });
      document.body.appendChild(flood);
      requestAnimationFrame(() => requestAnimationFrame(() => (flood.style.transform = "scale(1)")));
      await wait(600);
    }
    router.push("/thank-you");
  };

  return (
    <form noValidate onSubmit={onSubmit} className="grid grid-cols-2 gap-5 rounded-2xl border border-line bg-surface p-8 shadow-ui max-[560px]:grid-cols-1 max-[560px]:p-6">
      <div className={`${field} col-span-full`}>
        <label className={label} htmlFor="f-name">Full name</label>
        <input className={input} id="f-name" name="name" autoComplete="name" required minLength={2} />
        <Valid />
      </div>
      <div className={field}>
        <label className={label} htmlFor="f-email">Email</label>
        <input className={input} id="f-email" name="email" type="email" autoComplete="email" required />
        <Valid />
      </div>
      <div
        className={`${field} phone-field`}
        data-lenis-prevent // let the country list scroll with the mouse wheel (Lenis would take the wheel otherwise)
      >
        <label className={label} htmlFor="f-phone">Phone</label>
        <IntlTelInput
          initialCountry="in"
          countryOrder={["in", "ae", "us", "gb", "sg", "au", "ca", "sa", "qa"]}
          separateDialCode
          countrySearch
          showFlags
          placeholderNumberPolicy="OFF"
          loadUtils={() => import("intl-tel-input/utils")}
          onChangeNumber={setPhone}
          onChangeValidity={(valid) => {
            setPhoneValid(valid);
            setPhoneError(false);
          }}
          inputProps={{ id: "f-phone", name: "phone", required: true, autoComplete: "tel-national", className: input, "aria-invalid": phoneError || undefined }}
        />
        {phoneError && <p className="text-[0.8125rem] font-medium text-[#c0392b]">Please enter a valid phone number.</p>}
      </div>
      <div className={`${field} col-span-full`}>
        <label className={label} htmlFor="f-msg">Message <small className="font-normal text-faint">(optional)</small></label>
        <textarea className={`${input} min-h-28 resize-y`} id="f-msg" name="message" />
      </div>
      {/* honeypot for spam bots: hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="col-span-full flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-sm text-[0.8125rem] leading-normal text-faint">
          We’ll only use these details to arrange your demo. See our <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-accent">Privacy Policy</Link>.
        </p>
        <button ref={button} type="submit" disabled={state === "sending" || state === "sent"} data-state={state === "sending" || state === "sent" ? state : undefined} className={`${btnPrimary} submit-morph`}>
          <span className="submit-morph__label">Submit</span>
          <span className="submit-morph__spin" aria-hidden="true" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="submit-morph__check">
            <path d="M5 12l5 5 9-10" pathLength="1" />
          </svg>
          <span className="sr-only" role="status">{state === "sending" ? "Sending your request" : state === "sent" ? "Request sent" : ""}</span>
        </button>
      </div>
      {state === "error" && (
        <p role="alert" className="col-span-full rounded-lg border border-[color-mix(in_srgb,var(--warn)_35%,transparent)] bg-[color-mix(in_srgb,var(--warn)_8%,transparent)] px-4 py-3 text-[0.9375rem] text-body">
          Sorry, your request didn’t go through. Please try again, or call us on <a className="underline" href={PHONE.href}>{PHONE.display}</a>.
        </p>
      )}
    </form>
  );
}
