import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value,
            ...options,
          });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({
            name,
            value,
            ...options,
          });
        },
        remove(name: string, options: CookieOptions) {
          request.cookies.set({
            name,
            value: '',
            ...options,
          });
          response = NextResponse.next({
            request: {
              headers: request.headers,
            },
          });
          response.cookies.set({
            name,
            value: '',
            ...options,
          });
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();

  const url = request.nextUrl.clone();

  // 1. Guard: Protected Routes
  const protectedRoutes = ['/dashboard', '/admin', '/profile', '/leaderboard', '/community', '/rewards'];
  if (!user && protectedRoutes.some(route => url.pathname.startsWith(route))) {
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // 2. Guard: Role-Based Redirection
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();

    const role = profile?.role || 'ambassador';

    // Admin trying to access student pages
    if (role === 'admin' && (url.pathname.startsWith('/dashboard') || url.pathname === '/')) {
      url.pathname = '/admin';
      return NextResponse.redirect(url);
    }

    // Ambassador trying to access admin pages
    if (role === 'ambassador' && url.pathname.startsWith('/admin')) {
      url.pathname = '/dashboard';
      return NextResponse.redirect(url);
    }

    // Redirect logged-in users away from auth pages
    if (url.pathname === '/login' || url.pathname.startsWith('/signup')) {
      url.pathname = role === 'admin' ? '/admin' : '/dashboard';
      return NextResponse.redirect(url);
    }
  }

  return response;
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
