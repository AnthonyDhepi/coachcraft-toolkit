import type { Metadata } from "next";

import { AppHeader } from "@/components/navigation/AppHeader";
import { Providers } from "@/app/providers";

import "./globals.css";

export const metadata: Metadata = {
  title: "CoachCraft Toolkit",
  description: "Coaching calculators for nutrition, strength, conditioning, and monitoring.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans">
        <Providers>
          <AppHeader />
          <main className="mx-auto w-full max-w-6xl px-4 py-8">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
