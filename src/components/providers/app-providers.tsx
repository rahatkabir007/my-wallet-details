"use client";

import { Toaster } from "sonner";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="bottom-center"
        richColors
        closeButton
        toastOptions={{
          classNames: {
            toast: "font-sans border-2 border-line shadow-[4px_4px_0_#1f1a14]",
          },
        }}
      />
    </>
  );
}