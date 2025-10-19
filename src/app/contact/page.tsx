import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Contact Us — Peace Score',
  description: 'Get in touch with the Peace Score team.',
};

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <Card>
        <CardHeader className="items-center text-center">
          <CardTitle as="h1" className="font-headline text-3xl">Contact Us</CardTitle>
          <CardDescription>
            We'd love to hear from you! For any questions, feedback, or inquiries, please reach out.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-4">
          <p className="text-muted-foreground">
            You can email us directly at <Link href="mailto:inholika@gmail.com" className="text-primary underline">inholika@gmail.com</Link>
          </p>
          <Button asChild size="lg">
            <Link href="mailto:inholika@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Send Email
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
