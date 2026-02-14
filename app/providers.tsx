"use client";

import { UnitsProvider } from "@/components/providers/units-provider";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <UnitsProvider>
      {children}
      <Toaster />
    </UnitsProvider>
  );
}
