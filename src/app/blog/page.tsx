import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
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
    slug: 'benefits-of-using-peace-score',
    title: 'Peace Score इस्तेमाल करने के 5 बड़े फायदे',
    description: 'जानें कि Peace Score टूल कैसे आपकी डिजिटल आदतों को सुधारने, तनाव कम करने, और फोकस बढ़ाने में मदद कर सकता है।',
    date: 'October 19, 2025',
    imageId: 'blog-benefits-of-peace-score',
  },
  {
    slug: 'peace-score-kaise-use-kare',
    title: 'Peace Score का उपयोग कैसे करें: एक स्टेप-बाय-स्टेप गाइड',
    description: 'इस गाइड में जानें कि Peace Score टूल का उपयोग कैसे करें, अपने स्कोर को कैसे समझें, और अपने डिजिटल जीवन को बेहतर बनाने के लिए व्यक्तिगत सुझावों का लाभ कैसे उठाएं।',
    date: 'October 19, 2025',
    imageId: 'blog-peace-score-guide',
  },
  {
    slug: 'what-is-peace-score-in-hindi',
    title: 'Peace Score क्या है और यह आपके डिजिटल जीवन को कैसे सुधार सकता है?',
    description: 'जानें कि Peace Score कैसे आपके डिजिटल तनाव को मापता है और संतुलन खोजने में आपकी मदद करता है।',
    date: 'October 19, 2025',
    imageId: 'blog-what-is-peace-score',
  },
  {
    slug: 'benefits-of-digital-detox',
    title: 'The Surprising Benefits of a Digital Detox',
    description: 'Learn how taking a break from your devices can improve your mental health, sleep, and focus. We explore the science behind it and offer practical tips to get started.',
    date: 'October 19, 2025',
    imageId: 'blog-digital-detox',
  },
  {
    slug: 'manage-notifications',
    title: 'How to Manage Notifications and Reclaim Your Attention',
    description: 'Notifications are a major source of digital distraction. This guide will show you how to configure your phone to only receive the alerts that truly matter.',
    date: 'October 19, 2025',
    imageId: 'blog-manage-notifications',
  },
  {
    slug: 'nocturnal-screen-time',
    title: 'The Impact of Nocturnal Screen Time on Sleep Quality',
    description: 'Discover how blue light from screens before bed disrupts your sleep cycle and what you can do about it. Simple changes can lead to a more restful night.',
    date: 'October 19, 2025',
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
                </div>
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
