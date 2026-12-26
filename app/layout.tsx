import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faisal Majeed | AI Developer",
  description:
    "Faisal Majeed is an AI and software developer building intelligent products, backend systems, and practical applications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
