"use client";
import type { Session } from "next-auth";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type SessionState = {
          status: "loading" | "ready";
          session: Session | null;
};

export function useCurrentSession(): SessionState {
          const pathname = usePathname();
          const [state, setState] = useState<SessionState>({
                    status: "loading",
                    session: null,
          });
          
          useEffect(() => {
                    const controller = new AbortController();
                    async function readSession() {
                              try {
                                        const response = await fetch("/api/auth/session", {
                                                  cache: "no-store",
                                                  signal: controller.signal,
                                        });
                                        const data: Session | null = response.ok
                                        ? await response.json()
                                        : null;
                                        
                                        setState({
                                                  status: "ready",
                                                  session: data?.user ? data : null });
                              } catch {
                                        if (!controller.signal.aborted) {
                                                  setState({ status: "ready", session: null });
                                        }
                              }
                    }
                    
                    void readSession();
                    
                    return () => controller.abort();
          }, [pathname]);
          return state;
}