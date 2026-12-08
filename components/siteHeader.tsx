// // export default function SiteHeader() {
// //           return (
// //                     <header className="border-b border-slate-200 bg-white">

// //                               <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-5 sm:flex-row sm:items-
// //                               center sm:justify-between">

// //                               <a
// //                               href="<Link />"
// //                               className="text-xl font-bold text-blue-700"
// //                               >
// //                                         UMKM Digital Store
// //                               </a>
                              
// //                               <nav aria-label="Navigasi utama">
// //                                         <a
// //                                         href="#katalog"
// //                                         className="text-sm font-medium text-slate-600 hover:text-blue-700"
// //                                         >
// //                                                   Katalog Produk
// //                                         </a>
// //                               </nav>
// //                               </div>
// //                     </header>
// //           );
// // }

// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { AuthMenu } from "@/components/AuthMenu";
// import { useCart } from "@/components/CartProvider";

// export default function SiteHeader() {
//   const pathname = usePathname();
//   const { totalItems, hydrated } = useCart();

//   function navClass(href: string) {
//     const isActive =
//       href === "/"
//         ? pathname === "/"
//         : pathname === href || pathname.startsWith(`${href}/`);

//     return isActive
//       ? "font-semibold text-slate-900"
//       : "text-slate-600 hover:text-slate-900";
//   }

//   return (
//     <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
//       <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
//         <Link href="/" className="text-lg font-bold text-slate-900">
//           UMKM Digital Store
//         </Link>

//         <nav
//           aria-label="Navigasi utama"
//           className="flex flex-wrap items-center gap-4 text-sm font-medium"
//         >
//           <Link href="/" className={navClass("/")}>
//             Beranda
//           </Link>
//           <Link href="/products" className={navClass("/products")}>
//             Produk
//           </Link>
//           <Link
//             href="/keranjang"
//             className={`inline-flex items-center gap-1.5 ${navClass("/keranjang")}`}
//           >
//             <span>Keranjang</span>
//             <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
//               {hydrated ? totalItems : 0}
//             </span>
//           </Link>
//           <AuthMenu />
//         </nav>
//       </div>
//     </header>
//   );
// }

// // import Link from "next/link";
// // import { AuthMenu } from "@/components/AuthMenu";
// // import { CartIndicator } from "@/components/CartIndicator";
// // import { navItems, siteConfig } from "@/config/size";

// // const publicNavItems = navItems.filter(
// //           (item) => item.href !== "/akun"
// // );

// // const linkClass = "text-sm font-medium text-slate-600 hover:text-blue-700";

// // export default function SiteHeader() {
// //           return (
// //                     <header className="border-b border-slate-200 bg-white">
// //                               <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between" >
// //                                         <Link href="/" className="text-xl font-bold text-blue-700"> {siteConfig.name} </Link>
// //                                         <nav aria-label="Navigasi utama">
// //                                                   <ul className="flex flex-wrap items-center gap-5">
// //                                                             {publicNavItems.map((item) => (
// //                                                                       <li key={item.href}>
// //                                                                                 <Link href={item.href} className={linkClass}> {item.label} </Link>
// //                                                                       </li>
// //                                                             ))}
                                                            
// //                                                             <li> <Link href="/demo-api" className={linkClass}> Katalog (API) </Link> </li>
                                                            
// //                                                             <li> <CartIndicator /> </li>
// //                                                             <AuthMenu />
// //                                                   </ul>
// //                                         </nav>
// //                               </div>
// //                     </header>
// //           );
// // }


"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AuthMenu } from "@/components/AuthMenu";
import { useCart } from "@/components/CartProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, isHydrated } = useCart();

  function navClass(href: string) {
    const isActive =
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(`${href}/`);

    return isActive
      ? "font-semibold text-slate-900"
      : "text-slate-600 hover:text-slate-900";
  }

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
        <Link href="/" className="text-lg font-bold text-slate-900">
          UMKM Digital Store
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="flex flex-wrap items-center gap-4 text-sm font-medium"
        >
          <Link href="/" className={navClass("/")}>
            Beranda
          </Link>
          <Link href="/produk" className={navClass("/produk")}>
            Produk
          </Link>
          <Link
            href="/keranjang"
            className={`inline-flex items-center gap-1.5 ${navClass("/keranjang")}`}
          >
            <span>Keranjang</span>
            <span className="rounded-full bg-slate-900 px-2 py-0.5 text-xs font-semibold text-white">
              {isHydrated ? totalItems : 0}
            </span>
          </Link>
          <AuthMenu />
        </nav>
      </div>
    </header>
  );
}
