import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog — Peace Score',
  description: 'Articles and insights on digital wellness, focus, and finding a healthy tech-life balance.',
};

const dummyPosts = [
  {
    slug: 'benefits-of-digital-detox',
    title: 'The Surprising Benefits of a Digital Detox',
    description: 'Learn how taking a break from your devices can improve your mental health, sleep, and focus. We explore the science behind it and offer practical tips to get started.',
    date: 'October 15, 2024',
  },
  {
    slug: 'manage-notifications',
    title: 'How to Manage Notifications and Reclaim Your Attention',
    description: 'Notifications are a major source of digital distraction. This guide will show you how to configure your phone to only receive the alerts that truly matter.',
    date: 'October 10, 2024',
  },
  {
    slug: 'nocturnal-screen-time',
    title: 'The Impact of Nocturnal Screen Time on Sleep Quality',
    description: 'Discover how blue light from screens before bed disrupts your sleep cycle and what you can do about it. Simple changes can lead to a more restful night.',
    date: 'October 5, 2024',
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-4xl font-bold">Our Blog</h1>
        <p className="text-muted-foreground">Insights on digital wellness and a balanced life.</p>
      </header>
      <div className="space-y-6">
        {dummyPosts.map((post) => (
          <Card key={post.slug} className="transition-all hover:shadow-md">
            <Link href={`/blog/#`} className="block">
              <CardHeader>
                <CardTitle as="h2" className="text-2xl">{post.title}</CardTitle>
                <CardDescription>{post.date}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{post.description}</p>
                <div className="mt-4 flex items-center font-semibold text-primary">
                  Read More <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
