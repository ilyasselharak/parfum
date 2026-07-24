"use client";

import { QueryProvider } from "@/providers/query-provider";
import { AuthProvider } from "@/providers/auth-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { CartProvider } from "@/providers/cart-provider";
import { Toaster } from "@/components/ui/sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <QueryProvider>
      <AuthProvider>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <CartProvider>
            {children}
            <Toaster
              position="bottom-right"
              toastOptions={{ className: "font-body" }}
              richColors
              closeButton
            />
          </CartProvider>
        </ThemeProvider>
      </AuthProvider>
    </QueryProvider>
  );
}
