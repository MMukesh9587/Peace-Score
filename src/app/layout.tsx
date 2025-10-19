import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Inter } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Peace Score: Check Your Digital Wellness & Reduce Overload',
  description: 'Calculate your digital wellness score with Peace Score. Get personalized, AI-powered tips to reduce digital stress, improve focus, and find a healthier tech-life balance.',
  keywords: 'digital wellness, screen time, mental health, focus, digital detox, tech-life balance, reduce stress, AI recommendations',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Peace Score',
      url: 'https://peacescore.netlify.app',
      logo: 'https://peacescore.netlify.app/icon.png' // Assuming you have a logo here
    },
    {
      '@type': 'SoftwareApplication',
      name: 'Peace Score',
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      description: 'A digital wellness tool to calculate your level of digital overload and receive personalized, AI-powered recommendations for a healthier tech-life balance.',
      url: 'https://peacescore.netlify.app',
      author: {
        '@type': 'Person',
        name: 'Mukesh Kumar Yogi'
      },
      offers: {
        '@type': 'Offer',
        price: '0'
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable}`}>
      <head>
        <meta name="google-site-verification" content="b3sR0RVRAR-fGVCbRdHLjUGLMl_p6uUiWodhrQcDx0U" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={cn('font-body antialiased', 'min-h-screen bg-background')}>
        <div className="relative flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Toaster />
      </body>
    </html>
  );
}
