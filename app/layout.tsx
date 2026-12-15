import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import { SiteHeader } from "@/components/siteHeader";
import "./globals.css";
import TrpcProvider from "@/components/TrpcProvider";
import { storeFont } from "./fonts";

export const metadata: Metadata = {
  title: "UMKM Digital Store",
  description: "Katalog dan Manajemen Produk UMKM Lokal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body 
          className={`${storeFont.className} flex min-h-screen flex-col
          bg-slate-50 text-slate-900 antialiased`}
      >
        <CartProvider>
          <SiteHeader />
          <main className="mx-auto max-w-6xl px-4 py-8">
                    <TrpcProvider>{children}</TrpcProvider>
          </main>
          <footer className="mt-16 border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-500">
              © 2026 UMKM Digital Store — Praktikum Pemrograman Web 2
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
