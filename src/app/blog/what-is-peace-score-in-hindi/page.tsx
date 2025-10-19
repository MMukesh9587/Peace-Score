import { Card, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SocialShareButtons } from '@/components/social-share-buttons';

export const metadata: Metadata = {
  title: 'Peace Score क्या है? - डिजिटल तनाव कम करने का आपका तरीका',
  description: 'जानें कि Peace Score क्या है, यह कैसे आपके डिजिटल तनाव को मापता है, और आप अपने डिजिटल जीवन में शांति और संतुलन कैसे पा सकते हैं।',
  keywords: 'Peace Score, digital wellness in hindi, screen time, mental health, focus, digital detox, tech-life balance, reduce stress, hindi blog',
};

const getPlaceholderImage = (id: string) => {
  return placeholderImages.find(p => p.id === id);
};

const blogPost = {
  slug: 'what-is-peace-score-in-hindi',
  title: 'Peace Score क्या है और यह आपके डिजिटल जीवन को कैसे सुधार सकता है?',
  description: 'आज की डिजिटल दुनिया में, जहां हमारा जीवन स्मार्टफोन, सोशल मीडिया और अनगिनत नोटिफिकेशन से घिरा हुआ है, मानसिक शांति पाना एक चुनौती बन गया है। Peace Score एक ऐसा टूल है जो आपको यह समझने में मदद करता है कि आपकी डिजिटल आदतें आपके मानसिक स्वास्थ्य पर कैसा प्रभाव डाल रही हैं।',
  date: 'October 19, 2025',
  author: 'Peace Score Team',
  imageId: 'blog-what-is-peace-score',
  content: [
    {
      type: 'paragraph',
      text: 'आज की डिजिटल दुनिया में, जहां हमारा जीवन स्मार्टफोन, सोशल मीडिया और अनगिनत नोटिफिकेशन से घिरा हुआ है, मानसिक शांति पाना एक चुनौती बन गया है। Peace Score एक ऐसा टूल है जो आपको यह समझने में मदद करता है कि आपकी डिजिटल आदतें आपके मानसिक स्वास्थ्य पर कैसा प्रभाव डाल रही हैं।'
    },
    {
      type: 'paragraph',
      text: 'Peace Score 0 से 100 तक का एक अंक है जो आपकी डिजिटल सेहत को मापता है। यह स्कोर छह प्रमुख कारकों पर आधारित होता है:'
    },
    {
      type: 'list',
      items: [
        '**स्क्रीन टाइम:** आप अपने फोन पर कितना समय बिताते हैं।',
        '**सोशल मीडिया का उपयोग:** आप सोशल ऐप्स पर कितना समय खर्च करते हैं।',
        '**नोटिफिकेशन्स:** आपको दिन भर में कितने नोटिफिकेशन मिलते हैं।',
        '**फोन पिकअप:** आप दिन में कितनी बार अपना फोन उठाते हैं।',
        '**नींद की गुणवत्ता:** आपकी डिजिटल आदतें आपकी नींद को कैसे प्रभावित करती हैं।',
        '**फोकस का समय:** आप बिना किसी रुकावट के कितने समय तक ध्यान केंद्रित कर पाते हैं।'
      ]
    },
    {
      type: 'heading',
      text: 'Peace Score क्यों महत्वपूर्ण है?'
    },
    {
      type: 'paragraph',
      text: 'एक उच्च Peace Score का मतलब है कि आपका डिजिटल जीवन संतुलित है, जबकि कम स्कोर यह संकेत देता है कि आप डिजिटल ओवरलोड का सामना कर रहे हैं। यह आपको सचेत करता है ताकि आप अपनी आदतों को सुधार सकें और मानसिक तनाव को कम कर सकें। हमारा AI-पावर्ड इंजन आपके स्कोर के आधार पर व्यक्तिगत सुझाव देता है, जैसे - स्क्रीन टाइम सीमित करना, गैर-जरूरी नोटिफिकेशन बंद करना, या सोने से पहले स्क्रीन से दूर रहना।'
    },
    {
      type: 'paragraph',
      text: 'Peace Score का उपयोग करके, आप न केवल अपनी डिजिटल आदतों के प्रति जागरूक होते हैं, बल्कि उन्हें सुधारने के लिए व्यावहारिक कदम भी उठाते हैं। यह एक स्वस्थ और अधिक शांतिपूर्ण जीवन की ओर आपका पहला कदम है।'
    }
  ]
};

const blogPostSchema = {
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  'mainEntityOfPage': {
    '@type': 'WebPage',
    '@id': `https://peacescore.netlify.app/blog/${blogPost.slug}`
  },
  'headline': blogPost.title,
  'description': blogPost.description,
  'image': getPlaceholderImage(blogPost.imageId)?.imageUrl || '',
  'author': {
    '@type': 'Organization',
    'name': 'Peace Score'
  },
  'publisher': {
    '@type': 'Organization',
    'name': 'Peace Score',
    'logo': {
      '@type': 'ImageObject',
      'url': 'https://peacescore.netlify.app/icon.png'
    }
  },
  'datePublished': new Date(blogPost.date).toISOString(),
  'dateModified': new Date(blogPost.date).toISOString()
};


export default function BlogPostPage() {
  const image = getPlaceholderImage(blogPost.imageId);

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostSchema) }}
      />
      <article>
        <header className="mb-8">
            <h1 className="font-headline text-3xl md:text-4xl font-bold text-foreground mb-4">{blogPost.title}</h1>
            <div className="flex items-center gap-4 text-muted-foreground text-sm">
                 <div className="h-6 w-6 flex-shrink-0">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="hsl(var(--primary))"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path fill="none" d="M0 0H24V24H0z"></path> <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5-1.978-1.187-7.084-3.937-9.132-8.5h4.698l.934-1.556 3 5L13.566 13H17v-2h-4.566l-.934 1.556-3-5L6.434 11H2.21C2.074 10.363 2 9.696 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z"></path> </g> </g></svg>
                </div>
                <div className='flex items-center gap-2'>
                    <span className="font-semibold text-foreground">{blogPost.author}</span>
                     <BadgeCheck className="h-4 w-4 text-blue-500" />
                </div>
                <span>{blogPost.date}</span>
            </div>
        </header>

        {image && (
          <div className="relative h-64 w-full rounded-lg overflow-hidden mb-8">
            <Image
              src={image.imageUrl}
              alt={blogPost.title}
              data-ai-hint={image.imageHint}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}
        
        <div className="prose prose-lg mx-auto max-w-full text-foreground/90 prose-headings:text-foreground prose-strong:text-foreground">
          {blogPost.content.map((block, index) => {
            if (block.type === 'paragraph') {
              return <p key={index} className="mb-6">{block.text}</p>;
            }
            if (block.type === 'heading') {
              return <h2 key={index} className="font-headline text-2xl font-bold mt-10 mb-4">{block.text}</h2>;
            }
            if (block.type === 'list') {
              return (
                <ul key={index} className="list-disc space-y-2 pl-5 my-6">
                  {block.items.map((item, i) => (
                    <li key={i} dangerouslySetInnerHTML={{ __html: item }} />
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </div>
      </article>

      <SocialShareButtons title={blogPost.title} />

      <Card className="mt-12">
        <CardContent className="p-6">
            <div className="flex items-center gap-4">
                <div className="h-16 w-16 flex-shrink-0">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="hsl(var(--primary))"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path fill="none" d="M0 0H24V24H0z"></path> <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5-1.978-1.187-7.084-3.937-9.132-8.5h4.698l.934-1.556 3 5L13.566 13H17v-2h-4.566l-.934 1.556-3-5L6.434 11H2.21C2.074 10.363 2 9.696 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z"></path> </g> </g></svg>
                </div>
                <div>
                    <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold">{blogPost.author}</h3>
                        <BadgeCheck className="h-6 w-6 text-blue-500" />
                    </div>
                    <p className="text-muted-foreground">The Peace Score team is dedicated to helping people find a healthier relationship with technology through insightful tools and content.</p>
                </div>
            </div>
        </CardContent>
      </Card>

      <div className="mt-8 text-center">
          <Button asChild variant="outline">
              <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
              </Link>
          </Button>
      </div>
    </div>
  );
}
