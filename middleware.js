import { NextResponse } from 'next/server';

export function middleware(request) {
  const redirectDisabled = process.env.ENABLE_REDIRECT === 'false';

  const country =
    request.geo?.country ||
    request.headers.get('x-vercel-ip-country') ||
    request.headers.get('cf-ipcountry');

  // Allow localhost / dev previews (no geo header = dev environment)
  if (!country) return NextResponse.next();

  // Redirect non-India traffic to global Agni page
  if (!redirectDisabled && country !== 'IN') {
    return NextResponse.redirect('https://ravan.ai/agni', { status: 302 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/', '/case-studies/:path*', '/pricing', '/blog/:path*', '/press', '/integrations', '/roi-calculator'],
};
