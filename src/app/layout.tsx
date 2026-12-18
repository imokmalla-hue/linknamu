import type { Metadata } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

const title = `${profile.name} | 링크나무`;

export const metadata: Metadata = {
  title,
  description: profile.bio,
  openGraph: { title, description: profile.bio, type: "profile" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
