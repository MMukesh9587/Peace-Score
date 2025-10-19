import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-center gap-2 px-4 py-6 text-center text-sm text-muted-foreground md:flex-row md:justify-between">
        <p>Built based on a detailed prompt by a creative user.</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link href="/blog" className="hover:text-foreground hover:underline">
            Blog
          </Link>
          <Link href="/transparency" className="hover:text-foreground hover:underline">
            Transparency
          </Link>
          <Link href="/privacy" className="hover:text-foreground hover:underline">
            Privacy Policy
          </Link>
           <Link href="/contact" className="hover:text-foreground hover:underline">
            Contact Us
          </Link>
          <Link href="/sitemap" className="hover:text-foreground hover:underline">
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
}
