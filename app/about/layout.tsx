import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Us – Our Heritage & Ethical Goat Farm",
  description:
    "Learn about Al-Barbari Goat Farming in Lahore—our organic nutrition standards, compassionate care, and commitment to Shariah-compliant livestock.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
