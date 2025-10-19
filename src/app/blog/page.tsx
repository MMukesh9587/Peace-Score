import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: 'Blog — Peace Score',
  description: 'Articles and insights on digital wellness, focus, and finding a healthy tech-life balance.',
};

const getPlaceholderImage = (id: string) => {
  return placeholderImages.find(p => p.id === id);
};

const dummyPosts = [
  {
    slug: 'what-is-peace-score-in-hindi',
    title: 'Peace Score क्या है और यह आपके डिजिटल जीवन को कैसे सुधार सकता है?',
    description: 'जानें कि Peace Score कैसे आपके डिजिटल तनाव को मापता है और संतुलन खोजने में आपकी मदद करता है।',
    date: 'October 21, 2024',
    imageId: 'blog-what-is-peace-score',
  },
  {
    slug: 'benefits-of-digital-detox',
    title: 'The Surprising Benefits of a Digital Detox',
    description: 'Learn how taking a break from your devices can improve your mental health, sleep, and focus. We explore the science behind it and offer practical tips to get started.',
    date: 'October 15, 2024',
    imageId: 'blog-digital-detox',
  },
  {
    slug: 'manage-notifications',
    title: 'How to Manage Notifications and Reclaim Your Attention',
    description: 'Notifications are a major source of digital distraction. This guide will show you how to configure your phone to only receive the alerts that truly matter.',
    date: 'October 10, 2024',
    imageId: 'blog-manage-notifications',
  },
  {
    slug: 'nocturnal-screen-time',
    title: 'The Impact of Nocturnal Screen Time on Sleep Quality',
    description: 'Discover how blue light from screens before bed disrupts your sleep cycle and what you can do about it. Simple changes can lead to a more restful night.',
    date: 'October 5, 2024',
    imageId: 'blog-nocturnal-screen-time',
  },
];

export default function BlogPage() {
  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:py-12">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Our Blog</h1>
        <p className="mt-2 text-lg text-muted-foreground">Insights on digital wellness and a balanced life.</p>
      </header>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {dummyPosts.map((post) => {
          const image = getPlaceholderImage(post.imageId);
          return (
            <Card key={post.slug} className="flex flex-col overflow-hidden transition-all hover:shadow-lg">
              <Link href={`/blog/${post.slug}`} className="flex h-full flex-col">
                <div className="relative h-48 w-full">
                  {image && (
                    <Image
                      src={image.imageUrl}
                      alt={post.title}
                      data-ai-hint={image.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <CardHeader className="p-0">
                    <CardTitle as="h2" className="text-xl">{post.title}</CardTitle>
                    <CardDescription className="mt-2">{post.date}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-4 flex-1 p-0">
                    <p className="text-muted-foreground">{post.description}</p>
                  </CardContent>
                  <div className="mt-6 flex items-center font-semibold text-primary">
                    Read More <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
