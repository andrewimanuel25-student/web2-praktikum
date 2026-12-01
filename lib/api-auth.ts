// import "server-only";
// import { auth } from "@/auth";

// export async function requireApiAdmin(): Promise<Response | null> {
//           const session = await auth();
          
//           if (!session?.user) {
//                     return Response.json(
//                               {
//                                         error: {
//                                                   code: "UNAUTHENTICATED",
//                                                   message: "Anda harus login untuk melakukan tindakan ini.",
//                                         },
//                               },
//                               {
//                                         status: 401
//                               }
//                     );
//           }
          
//           if (session.user.role !== "admin") {
//                     return Response.json(
//                               {
//                                         error: {
//                                                   code: "FORBIDDEN",
//                                                   message: "Anda tidak memiliki izin untuk tindakan ini.",
//                                         },
//                               },
//                               {
//                                         status: 403
//                               }
//                     );
//           }
//           return null;
// }

import { NextResponse } from "next/server";
import { auth } from "@/auth";

export async function requireApiAdmin() {
          const session = await auth();

          if (!session?.user) {
                    return {
                              ok: false as const,
                              response: NextResponse.json(
                                        { error: "Unauthorized. Silakan login terlebih dahulu." },
                                        { status: 401 }
                              ),
                    };
          }

          if (session.user.role !== "admin") {
                    return {
                              ok: false as const,
                              response: NextResponse.json(
                                        { error: "Forbidden. Hanya admin yang dapat melakukan operasi ini." },
                                        { status: 403 }
                              ),
                    };
          }

          return {
                    ok: true as const,
                    session,
          };
}
