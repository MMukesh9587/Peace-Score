import { HeartPulse, Home } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <HeartPulse className="h-7 w-7 text-primary" />
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            Peace Score
          </h1>
        </Link>
        <nav>
          <Link href="/" passHref>
            <Button variant="ghost">
              <Home className="mr-2 h-4 w-4" />
              Home
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
