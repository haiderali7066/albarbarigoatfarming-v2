import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Founder & CEO Message – Shah Zaman",
  description:
    "Read the leadership message from Al-Barbari Goat Farming founder Shah Zaman on purity, customer trust, and ethical livestock rearing in Lahore.",
  path: "/ceo",
});

export default function CeoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
