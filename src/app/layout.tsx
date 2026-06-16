import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Musfique | Portfolio",
  description: "Professional portfolio with design, motion, consulting, and digital experience work.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
