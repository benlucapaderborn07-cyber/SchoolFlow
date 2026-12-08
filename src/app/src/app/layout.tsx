import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SchoolFlow",
  description: "Dein smarter digitaler Stundenplan."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
