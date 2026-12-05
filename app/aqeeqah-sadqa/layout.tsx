import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Aqeeqah & Sadqah Services in Lahore",
  description:
    "Arrange 24/7 Shariah-compliant Sadqah and Aqeeqah goat sacrifices in Lahore with live video proof and direct meat distribution or home delivery.",
  path: "/aqeeqah-sadqa",
});

export default function AqeeqahSadqaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
