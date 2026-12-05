import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Premium Bakray – Purebred Goats for Sale in Lahore",
  description:
    "Browse healthy Barbari, Beetal, Boer, Rajanpuri, Nuqri, Teddy, Desi, and Gulabi goats for Aqeeqah, Sadqah, and Eid Qurbani in Lahore.",
  path: "/bakray",
  image: "/bakray/Barbari-Bakra.png",
});

export default function BakrayLayout({ children }: { children: React.ReactNode }) {
  return children;
}
