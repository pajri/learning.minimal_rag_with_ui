import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Document RAG Workspace",
  description: "Upload documents, index a knowledge base, and chat with source-grounded answers.",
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
