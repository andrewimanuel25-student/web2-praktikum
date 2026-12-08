// import TrpcProvider from "@/components/TrpcProvider";
// import "./globals.css";
// import Link from "next/link";
// import LogoutButton from "@/components/LogoutButton";
// import { auth } from "@/auth";

// // export default async function RootLayout(
// //           { children }: { children: React.ReactNode }
// // ) {
// //           const session = await auth();

// //           return (
// //                     <html lang="id">
// //                               <body>
// //                               <header style={{ borderBottom: "1px solid #e5e7eb" }}>
// //                                         <nav
// //                                                   style={{
// //                                                             maxWidth: "1000px",
// //                                                             margin: "0 auto",
// //                                                             padding: "16px",
// //                                                             display: "flex",
// //                                                             justifyContent: "space-between",
// //                                                             alignItems: "center",
// //                                                             gap: "12px",
// //                                                   }}
// //                                         >
// //                                         <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
// //                                                   <Link href="/" style={{ fontWeight: 700 }}>
// //                                                             UMKM Digital Store
// //                                                   </Link>
// //                                                   <Link href="/products">Katalog</Link>
// //                                                   {session?.user?.role === "admin" && (
// //                                                   <Link href="/products/manage">Kelola Produk</Link>
// //                                                   )}
// //                                                   {session?.user && <Link href="/account">Akun</Link>}
// //                                         </div>

// //                                         <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
// //                                                   {session?.user ? (
// //                                                   <>
// //                                                   <span style={{ fontSize: "14px", color: "#4b5563" }}>
// //                                                             {session.user.name} ({session.user.role})
// //                                                   </span>
// //                                                   <LogoutButton />
// //                                                   </>
// //                                                   ) : (
// //                                                   <Link href="/login">Login</Link>
// //                                                   )}
// //                                         </div>
// //                                         </nav>
// //                               </header>
// //                                         {children}
// //                               </body>
// //                     </html>
// //           );
// // }


// import type { Metadata } from "next";
// //import Link from "next/link";
// //import { auth } from "@/auth";
// //import LogoutButton from "@/components/LogoutButton";
// //import TrpcProvider from "@/components/TrpcProvider";
// import SiteHeader from "@/components/siteHeader";
// import "./globals.css";
// import { CartProvider } from "@/components/CartProvider";

// export const metadata: Metadata = {
//   title: "UMKM Digital Store",
//   description: "Katalog dan Manajemen Produk UMKM Lokal",
// };

// export default async function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   const session = await auth();

//   return (
//     <html lang="id">
//       <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
//         <CartProvider>
//           <SiteHeader />
//           <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
//           <footer className="mt-16 border-t border-slate-200 bg-white">
//             <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-500">
//               © 2026 UMKM Digital Store — Praktikum Pemrograman Web 2
//             </div>
//           </footer>
//         </CartProvider>
//       </body>
//     </html>
//   );

// //   return (
// //     <html lang="id">
// //       <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
// //         <header className="border-b border-slate-200 bg-white">
// //           <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
// //             <Link href="/" className="text-lg font-bold text-slate-900">
// //               UMKM Digital Store
// //             </Link>

// //             <nav className="flex items-center gap-4 text-sm font-medium text-slate-600">
// //               <Link href="/" className="hover:text-slate-900">
// //                 Beranda
// //               </Link>
// //               <Link href="/products" className="hover:text-slate-900">
// //                 Produk
// //               </Link>
// //               {session?.user?.role === "admin" && (
// //                 <Link href="/products/manage" className="hover:text-slate-900">
// //                   Kelola Produk
// //                 </Link>
// //               )}
// //               {session?.user ? (
// //                 <>
// //                   <Link href="/account" className="hover:text-slate-900">
// //                     Akun ({session.user.name})
// //                   </Link>
// //                   <LogoutButton />
// //                 </>
// //               ) : (
// //                 <Link
// //                   href="/login"
// //                   className="rounded-lg bg-slate-900 px-3 py-1.5 text-white hover:bg-slate-800"
// //                 >
// //                   Login
// //                 </Link>
// //               )}
// //             </nav>
// //           </div>
// //         </header>

// //         <main className="mx-auto max-w-6xl px-4 py-8">
// //           <TrpcProvider>{children}</TrpcProvider>
// //         </main>

// //         <footer className="mt-16 border-t border-slate-200 bg-white">
// //           <div className="mx-auto max-w-6xl px-4 py-6 text-center text-xs text-slate-500">
// //             © 2026 UMKM Digital Store — Praktikum Pemrograman Web 2
// //           </div>
// //         </footer>
// //       </body>
// //     </html>
// //   );
// }


import type { Metadata } from "next";
import { CartProvider } from "@/components/CartProvider";
import { SiteHeader } from "@/components/siteHeader";
import "./globals.css";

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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <CartProvider>
          <SiteHeader />
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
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
