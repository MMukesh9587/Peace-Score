import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sitemap — Peace Score',
  description: 'A list of all pages on the Peace Score website.',
};

const pages = [
  { href: '/', title: 'Home', description: 'Calculate your digital wellness score.' },
  { href: '/blog', title: 'Blog', description: 'Articles and insights on digital wellness.' },
  { href: '/transparency', title: 'About & Transparency', description: 'Learn how the Peace Score is calculated.' },
  { href: '/privacy', title: 'Privacy Policy', description: 'Read our commitment to your privacy.' },
  { href: '/contact', title: 'Contact Us', description: 'Get in touch with us.' },
];

export default function SitemapPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="font-headline text-3xl">Sitemap</CardTitle>
          <p className="text-muted-foreground">A complete list of pages on our site.</p>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {pages.map((page) => (
              <li key={page.href}>
                <Link href={page.href}>
                  <div className="flex items-center justify-between rounded-lg border p-4 transition-colors hover:bg-accent hover:text-accent-foreground">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{page.title}</h3>
                      <p className="text-muted-foreground">{page.description}</p>
                    </div>
                    <ArrowRight className="h-5 w-5 text-primary" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
