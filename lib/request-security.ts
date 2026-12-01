import "server-only";
function forbidden(code: string, message: string) {
          return Response.json(
                    { error: { code, message } },
                    { status: 403 }
          );
}

export function requireSameOrigin(
          request: Request
): Response | null {
          const origin = request.headers.get("origin");
          if (!origin) {
                    return forbidden(
                    "ORIGIN_REQUIRED",
                    "Header Origin wajib dikirim."
                    );
          }

          let receivedOrigin: string;

          try {
                    receivedOrigin = new URL(origin).origin;
          } catch {
                    return forbidden(
                    "INVALID_ORIGIN",
                    "Header Origin tidak valid."
                    );
          }

          const expectedOrigin = new URL(request.url).origin;

          if (receivedOrigin !== expectedOrigin) {
                    return forbidden(
                    "CROSS_ORIGIN_REQUEST",
                    "Permintaan lintas origin ditolak."
                    );
          }

          const fetchSite = request.headers.get("sec-fetch-site");
          
          if (fetchSite && fetchSite !== "same-origin") {
                    return forbidden(
                    "CROSS_SITE_REQUEST",
                    "Permintaan lintas situs ditolak."
                    );
          }
          return null;
}