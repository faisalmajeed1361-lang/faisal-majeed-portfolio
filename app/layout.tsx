import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Faisal Majeed | AI Developer & Software Engineer",
  description: "Portfolio of Faisal Majeed — AI developer building practical AI, web and mobile applications.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
