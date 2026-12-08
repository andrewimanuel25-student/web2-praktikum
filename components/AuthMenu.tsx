"use client";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import { useCurrentSession } from "@/lib/use-current-session";

const linkClass = "text-sm font-medium text-slate-600 hover:text-blue-700";

export function AuthMenu() {
          const { status, session } = useCurrentSession();
          const isAdmin = session?.user?.role === "admin";
          
          if (status === "loading") {
                    return null; // menu pengguna menunggu sesi dibaca
          }
          
          if (!session?.user) {
                    return (
                              <li>
                                        <Link href="/login" className={linkClass}> Login </Link>
                              </li>
                    );
          }
          
          return (
                    <>
                              {isAdmin && (
                                        <li>
                                                  <Link href="/produk/new" className={linkClass}> Tambah Produk </Link>
                                        </li>
                              )}
                              
                              <li>
                                        <Link href="/akun" className={linkClass}> Akun </Link>
                              </li>
                              
                              <li> <LogoutButton /> </li>
                    </>
          );
}