import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CV & Project Portfolio",
  description: "A portfolio of selected projects, experience, and ideas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
