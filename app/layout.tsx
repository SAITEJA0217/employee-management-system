import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PeopleDesk | Employee Management",
  description: "A simple employee management system built with Next.js, TypeScript, SQLite, Git and GitHub.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
