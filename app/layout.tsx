import type { Metadata } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Skin Microbiome Explorer",
  description:
    "Explore bacteria and fungi found on human skin — filter by type and sort by relative abundance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
