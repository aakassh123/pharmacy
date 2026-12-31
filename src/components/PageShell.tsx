"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AuthModal } from "@/components/AuthModal";

export function PageShell({ children }: { children: React.ReactNode }) {
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-transparent flex flex-col">
      <Navbar onOpenAuth={() => setAuthOpen(true)} />
      <main className="flex-1 w-full">{children}</main>
      <Footer />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
