import { SOCIAL } from "@/lib/site";

// Curengo's social profiles with their line icons (24px grid, drawn with stroke). Used in the phone menu and the footer.
// `color` = each platform's own brand colour for the footer icon (LinkedIn blue, Instagram pink; LinkedIn's lighter blue on the dark theme).
// `fill` = the same colour as a solid circle, for the purple phone menu (outlines don't show on purple).
// Full class strings so Tailwind picks them up.
export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: SOCIAL.linkedin, color: "border-[#0a66c2] text-[#0a66c2] hover:bg-[#0a66c2] dark:border-[#70b5f9] dark:text-[#70b5f9]", fill: "bg-[#0a66c2]",  icon: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></> },
  { label: "Instagram", href: SOCIAL.instagram, color: "border-[#e4405f] text-[#e4405f] hover:bg-[#e4405f]", fill: "bg-[#e4405f]",  icon: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
];
