"use client";
import { useState } from "react";
import { invalidateProductCacheAcrossTabs } from "@/lib/product-cache";

type Props = {
          productId: string;
          currentName: string;
          onChanged: () => void;
};

export function AdminProductActions({ productId, currentName, onChanged, }: Props) {
          const [loading, setLoading] = useState(false);
          const [message, setMessage] = useState("");

          async function sendRequest( init: RequestInit, successMessage: string ) {
                    setLoading(true);
                    setMessage("");
                    
                    try {
                              const response = await fetch(
                                        `/api/products/${encodeURIComponent(productId)}`,
                                        init
                              );
                              if (!response.ok) {
                                        const result = await response.json().catch(() => null);
                                        throw new Error( result?.error?.message ?? "Operasi gagal." );
                              }
                              // Hanya setelah API menyatakan operasi berhasil.
                              invalidateProductCacheAcrossTabs();
                              onChanged();
                              setMessage(successMessage);
                    } catch (err) {
                              setMessage(
                                        err instanceof Error ? err.message : "Operasi gagal."
                              );
                    } finally {
                              setLoading(false);
                    }
          }

          async function renameProduct() {
                    const name = window.prompt("Nama produk baru:", currentName);
                    if (name === null) { return; }
                    
                    await sendRequest(
                              {
                                        method: "PATCH",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ name }),
                              },
                              "Nama produk diperbarui."
                    );
          }

          async function deleteProduct() {
                    const confirmed = window.confirm(
                              "Apakah Anda yakin ingin menghapus produk ini?"
                    );
                    if (!confirmed) { return; }
                    await sendRequest( { method: "DELETE" }, "Produk berhasil dihapus." );
          }

          return (
                    <div className="flex flex-wrap gap-2">
                              <button
                                        type="button"
                                        disabled={loading}
                                        onClick={() => void renameProduct()}
                                        className="rounded border px-3 py-1"
                              >
                                        Ubah Nama
                              </button>
                              
                              <button
                                        type="button"
                                        disabled={loading}
                                        onClick={() => void deleteProduct()}
                                        className="rounded border px-3 py-1"
                              >
                                        {loading ? "Memproses..." : "Hapus"}
                              </button>
                              
                              {message && <p role="status">{message}</p>}
                    </div>
          );
}