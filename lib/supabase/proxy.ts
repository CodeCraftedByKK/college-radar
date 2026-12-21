import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });

          response = NextResponse.next({ request });

          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data } = await supabase.auth.getClaims();

  const loggedIn = Boolean(data?.claims?.sub);
  const path = request.nextUrl.pathname;

  const protectedRoutes = ["/profile", "/predict"];

  const protectedPage = protectedRoutes.some(
    (route) => path === route || path.startsWith(route + "/")
  );

  const authPage = path === "/login" || path === "/signup";

  let url = null;

  if (!loggedIn && protectedPage) {
    url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", path);
  }

  if (loggedIn && authPage) {
    url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
  }

  if (url) {
    const redirect = NextResponse.redirect(url);

    response.cookies.getAll().forEach((cookie) => {
      redirect.cookies.set(cookie);
    });

    return redirect;
  }

  return response;
}