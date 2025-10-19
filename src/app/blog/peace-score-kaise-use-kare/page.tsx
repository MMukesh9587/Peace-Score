import { Card, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SocialShareButtons } from '@/components/social-share-buttons';

export const metadata: Metadata = {
  title: 'Peace Score का उपयोग कैसे करें - स्टेप-बाय-स्टेप गाइड',
  description: 'Peace Score टूल का उपयोग करके अपनी डिजिटल सेहत को समझें। यह गाइड आपको स्कोर कैलकुलेट करने, परिणामों को समझने और डिजिटल संतुलन पाने में मदद करेगी।',
  keywords: 'Peace Score guide hindi, how to use peace score, digital wellness tool, screen time management, hindi tech guide',
};

const getPlaceholderImage = (id: string) => {
  return placeholderImages.find(p => p.id === id);
};

const blogPost = {
  slug: 'peace-score-kaise-use-kare',
  title: 'Peace Score का उपयोग कैसे करें: एक स्टेप-बाय-स्टेप गाइड',
  description: 'Peace Score एक शक्तिशाली टूल है जो आपको अपनी डिजिटल आदतों को समझने और सुधारने में मदद करता है। यह गाइड आपको बताएगी कि आप इसका अधिकतम लाभ कैसे उठा सकते हैं।',
  date: 'October 25, 2024',
  author: 'Peace Score Team',
  imageId: 'blog-peace-score-guide',
  content: [
    {
      type: 'paragraph',
      text: 'Peace Score आपको यह समझने में मदद करता है कि आपकी डिजिटल आदतें आपके मानसिक स्वास्थ्य पर कैसा असर डाल रही हैं। इसका उपयोग करना बहुत आसान है। नीचे दिए गए स्टेप्स का पालन करें:'
    },
    {
      type: 'heading',
      text: 'स्टेप 1: अपनी डिजिटल आदतों की जानकारी दें'
    },
    {
      type: 'paragraph',
      text: 'होमपेज पर, आपको छह आसान सवालों के जवाब देने होंगे। ये सवाल आपकी दैनिक डिजिटल गतिविधियों से जुड़े हैं, जैसे:'
    },
    {
      type: 'list',
      items: [
        'आप दिन में कितनी देर स्क्रीन देखते हैं।',
        'सोशल मीडिया पर कितना समय बिताते हैं।',
        'आपको कितने नोटिफिकेशन्स मिलते हैं।',
        'आप कितनी बार फोन उठाते हैं।',
        'आप कितने घंटे सोते हैं।',
        'आप कितनी देर तक बिना ध्यान भटके काम कर पाते हैं।',
      ]
    },
    {
      type: 'paragraph',
      text: 'स्लाइडर का उपयोग करके अपनी अनुमानित जानकारी भरें। यह पूरी तरह से गोपनीय है; आपका डेटा कहीं भी सेव नहीं होता।'
    },
    {
      type: 'heading',
      text: 'स्टेप 2: अपना Peace Score कैलकुलेट करें'
    },
    {
      type: 'paragraph',
      text: 'सभी सवालों के जवाब देने के बाद, "Calculate Peace Score" बटन पर क्लिक करें। हमारा सिस्टम तुरंत आपके जवाबों के आधार पर 0 से 100 के बीच एक स्कोर तैयार करेगा।'
    },
    {
      type: 'heading',
      text: 'स्टेप 3: अपने स्कोर और सुझावों को समझें'
    },
    {
      type: 'paragraph',
      text: 'आपका स्कोर स्क्रीन पर एक गेज के रूप में दिखाई देगा। यह चार श्रेणियों में से एक में होगा: Overloaded, High stress, Moderate, या Calm & Balanced. यह आपको आपकी वर्तमान डिजिटल सेहत का एक त्वरित स्नैपशॉट देता है।'
    },
    {
      type: 'paragraph',
      text: 'स्कोर के ठीक नीचे, आपको तीन व्यक्तिगत सुझाव मिलेंगे। ये सुझाव AI द्वारा आपके डेटा के आधार पर तैयार किए जाते हैं ताकि वे आपके लिए सबसे अधिक प्रासंगिक हों। इन छोटे-छोटे बदलावों को अपनाकर आप अपने स्कोर में सुधार कर सकते हैं।'
    },
     {
      type: 'heading',
      text: 'स्टेप 4: नियमित रूप से जांच करें'
    },
    {
      type: 'paragraph',
      text: 'डिजिटल आदतें समय के साथ बदलती हैं। अपने Peace Score को नियमित रूप से, जैसे हर हफ्ते या महीने में, जांचें। इससे आपको अपनी प्रगति को ट्रैक करने और यह देखने में मदद मिलेगी कि आपकी कोशिशें कितना रंग ला रही हैं।'
    },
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
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="hsl(var(--primary))"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path fill="none" d="M0 0H24V24H0z"></path> <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5-1.978-1.187-7.084-3.937-9.132-8.5h4.698l.934-1.556 3 5L13.566 13H17v-2h-4.566l.934 1.556-3-5L6.434 11H2.21C2.074 10.363 2 9.696 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z"></path> </g> </g></svg>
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
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="h-full w-full" fill="hsl(var(--primary))"><g id="SVGRepo_bgCarrier" strokeWidth="0"></g><g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <path fill="none" d="M0 0H24V24H0z"></path> <path d="M16.5 3C19.538 3 22 5.5 22 9c0 7-7.5 11-10 12.5-1.978-1.187-7.084-3.937-9.132-8.5h4.698l.934-1.556 3 5L13.566 13H17v-2h-4.566l.934 1.556-3-5L6.434 11H2.21C2.074 10.363 2 9.696 2 9c0-3.5 2.5-6 5.5-6C9.36 3 11 4 12 5c1-1 2.64-2 4.5-2z"></path> </g> </g></svg>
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

    