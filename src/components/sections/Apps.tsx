import SectionHead from "../SectionHead";
import Image from "next/image";

// Home panel 5 (copy from the client's doc, Nov 2026). The phones show the screens Curengo picked for each app (WhatsApp, 28 Nov).
const APPS = [
  // play / appStore: the store links, once Curengo sends them. Empty = the badge shows without a link.
  { name: "Patient App", text: "Access relevant health records, manage appointments and stay informed about recovery-related updates.", shot: "/screens/patient-app.webp", play: "", appStore: "" },
  { name: "Partner App", text: "Enable authorised healthcare partners to access relevant patient information and coordinate activities across the care network.", shot: "/screens/partner-app.webp", play: "", appStore: "" },
];

// Official store badges (public/badges): Google Play and Apple's black "Download on the App Store", same height
function StoreBadge({ href, src, alt }: { href: string; src: string; alt: string }) {
  const img = <Image src={src} alt={alt} width={135} height={40} unoptimized className="h-10 w-auto" />;
  return href ? <a href={href} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-80">{img}</a> : img;
}

export default function Apps() {
  return (
    <section id="apps" className="teal sec-tight">
      <div className="wrap">
        <SectionHead
          title={<>Keeping Everyone Connected<br />to the Care Journey</>}
          lede="Better recovery experiences begin with better communication. CURENGO connects patients, families, referring doctors and care providers through dedicated digital applications."
        />
        <div className="grid grid-cols-2 gap-6 max-[1000px]:grid-cols-1">
          {APPS.map((a) => (
            <article key={a.name} data-reveal className="grid grid-cols-[minmax(0,1fr)_13rem] items-end gap-8 overflow-hidden rounded-2xl border border-line bg-surface px-8 pt-8 max-[520px]:grid-cols-1 max-[520px]:px-6 max-[520px]:pt-6">
              <div className="self-start pb-8 max-[520px]:pb-0">
                <h3 className="text-xl font-semibold text-heading">{a.name}</h3>
                <p className="mt-3 leading-[1.65] text-muted">{a.text}</p>
                <div className="mt-6 flex flex-wrap gap-3 max-[520px]:justify-center">
                  <StoreBadge href={a.play} src="/badges/google-play.svg" alt={`Get the Curengo ${a.name} on Google Play`} />
                  <StoreBadge href={a.appStore} src="/badges/app-store.svg" alt={`Download the Curengo ${a.name} on the App Store`} />
                </div>
              </div>
              {/* the real app screen in a simple phone frame, cut off at the card's bottom edge */}
              <div className="relative aspect-[9/15] overflow-hidden rounded-t-[1.75rem] border-x-[6px] border-t-[6px] border-[#1d1a33] bg-white max-[520px]:mx-auto max-[520px]:w-52">
                <Image src={a.shot} alt={`Curengo ${a.name}: real screen`} fill unoptimized className="object-cover object-top" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
