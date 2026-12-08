import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SchoolFlow",
  description: "Dein smartes digitales Klassenbuch.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
