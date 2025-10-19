import { NextResponse } from 'next/server';
import { type MetadataRoute } from 'next';

export function GET(): NextResponse {
  // TODO: Replace with your actual domain when you deploy
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com';

  const robots: MetadataRoute.Robots = {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };

  const robotsTxt = `User-Agent: ${robots.rules.userAgent}
Allow: ${Array.isArray(robots.rules.allow) ? robots.rules.allow.join('\n') : robots.rules.allow}
Sitemap: ${robots.sitemap}`;

  return new NextResponse(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
