import type { Metadata } from "next";
import { profile } from "@/content/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.roles[0]}`,
  description: profile.about.paragraph,
  openGraph: {
    title: `${profile.name} — ${profile.roles[0]}`,
    description: profile.about.paragraph,
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — ${profile.roles[0]}`,
    description: profile.about.paragraph,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="paper">
      <body className="antialiased">{children}</body>
    </html>
  );
}
