import { type MetadataRoute } from 'next';

export function GET(): MetadataRoute.Robots {
  // TODO: Replace with your actual domain when you deploy
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com';

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
