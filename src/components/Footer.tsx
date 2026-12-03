import Image from "next/image";
import Link from "next/link";
import { ADDRESS, PHONE, EMAIL } from "@/lib/site";
import { SOCIAL_LINKS } from "./socialLinks";

const linkClass = "text-muted no-underline hover:text-accent";

export default function Footer() {
  return (
    <footer className="border-t border-line pt-14 pb-8 text-[0.9375rem] text-muted">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-8 max-[820px]:grid-cols-2 max-[480px]:grid-cols-1">
          <div className="max-[820px]:col-span-full">
            <Link href="/" data-home aria-label="Curengo home" className="inline-block">
              <Image src="/brand/curengo-logo.png" alt="" width={720} height={267} className="h-14 w-auto max-[560px]:h-12 dark:hidden" />
              <Image src="/brand/curengo-logo-reverse.png" alt="" width={360} height={124} className="hidden h-14 w-auto max-[560px]:h-12 dark:block" />
            </Link>
            <p className="mt-4 max-w-88 leading-relaxed">Rehabilitation Management Information System. Digitizing the Continuum of Care.</p>
          </div>
          <div>
            <h2 className="mb-3.5 text-sm font-semibold text-heading">Product</h2>
            <ul className="grid gap-2">
              <li><Link className={linkClass} href="/#solutions">Solutions</Link></li>
              <li><Link className={linkClass} href="/#platform">Platform &amp; modules</Link></li>
              <li><Link className={linkClass} href="/#abdm">ABDM integration</Link></li>
              <li><Link className={linkClass} href="/pricing">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-3.5 text-sm font-semibold text-heading">Company</h2>
            <ul className="grid gap-2">
              <li><Link className={linkClass} href="/about">About</Link></li>
              <li><Link className={linkClass} href="/book-a-demo">Contact</Link></li>
            </ul>
            <h2 className="mt-6 mb-3.5 text-sm font-semibold text-heading">Socials</h2>
            <ul className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Curengo on ${s.label}`}
                    className="grid size-10 place-items-center rounded-full border border-line text-muted no-underline transition-colors hover:border-accent hover:text-accent"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-[1.125rem]">
                      {s.icon}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-3.5 text-sm font-semibold text-heading">Office</h2>
            <address className="not-italic leading-relaxed">{ADDRESS}</address>
            <h2 className="mt-6 mb-3.5 text-sm font-semibold text-heading">Contact</h2>
            <address className="grid gap-2 not-italic">
              <a className={linkClass} href={PHONE.href}>{PHONE.display}</a>
              <a className={linkClass} href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </address>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[0.8125rem] text-faint">
          <span>© 2026 Curengo</span>
          <nav aria-label="Legal" className="flex gap-5">
            <Link className="text-faint no-underline hover:text-accent" href="/privacy-policy">Privacy Policy</Link>
            <Link className="text-faint no-underline hover:text-accent" href="/terms-of-use">Terms of Use</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
