import { Card, CardContent } from '@/components/ui/card';
import type { Metadata } from 'next';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, Lightbulb, Zap, ShieldCheck, HeartPulse } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SocialShareButtons } from '@/components/social-share-buttons';

export const metadata: Metadata = {
  title: 'Peace Score इस्तेमाल करने के 5 बड़े फायदे - Peace Score',
  description: 'जानें कि Peace Score टूल कैसे आपकी डिजिटल आदतों को सुधारने, तनाव कम करने, और फोकस बढ़ाने में मदद कर सकता है। अपनी डिजिटल सेहत को आज ही बेहतर बनाएं।',
  keywords: 'Peace Score benefits hindi, digital wellness advantages, reduce screen time, improve focus, mental peace, tech-life balance hindi',
};

const getPlaceholderImage = (id: string) => {
  return placeholderImages.find(p => p.id === id);
};

const blogPost = {
  slug: 'benefits-of-using-peace-score',
  title: 'Peace Score इस्तेमाल करने के 5 बड़े फायदे',
  description: 'डिजिटल दुनिया में संतुलन बनाना मुश्किल हो सकता है। Peace Score एक फ्री टूल है जो आपकी मदद करता है। यहाँ इसके इस्तेमाल के 5 प्रमुख फायदे दिए गए हैं:',
  date: 'October 19, 2025',
  author: 'Peace Score Team',
  imageId: 'blog-benefits-of-peace-score',
  content: [
    {
      type: 'paragraph',
      text: 'आज की तेजी से भागती दुनिया में, डिजिटल उपकरणों से दूर रहना लगभग असंभव है। लेकिन क्या आप जानते हैं कि आपकी डिजिटल आदतें आपके मानसिक स्वास्थ्य पर कैसा असर डाल रही हैं? Peace Score एक ऐसा टूल है जो न केवल आपकी डिजिटल सेहत को मापता है, बल्कि उसे बेहतर बनाने के रास्ते भी दिखाता है। आइए जानते हैं इसके इस्तेमाल के 5 बड़े फायदे:'
    },
    {
      type: 'heading',
      icon: HeartPulse,
      text: '1. अपनी डिजिटल आदतों के प्रति जागरूकता बढ़ाएं'
    },
    {
      type: 'paragraph',
      text: 'Peace Score आपको आईना दिखाता है। यह आपको बताता है कि आप वास्तव में अपने फोन पर कितना समय बिता रहे हैं, कितने नोटिफिकेशन्स आपको परेशान करते हैं, और आपकी नींद पर इसका क्या असर पड़ रहा है। जब आप इन आंकड़ों को देखते हैं, तो आप अपनी आदतों को बेहतर ढंग से समझ पाते हैं—और यही सुधार की ओर पहला कदम है।'
    },
    {
      type: 'heading',
      icon: ShieldCheck,
      text: '2. डिजिटल तनाव और चिंता कम करें'
    },
    {
      type: 'paragraph',
      text: 'लगातार नोटिफिकेशन, सोशल मीडिया का दबाव और हमेशा "ऑनलाइन" रहने की भावना तनाव पैदा करती है। Peace Score आपको उन क्षेत्रों की पहचान करने में मदद करता है जो सबसे ज्यादा तनाव पैदा कर रहे हैं। इसके व्यक्तिगत सुझावों (जैसे, गैर-जरूरी नोटिफिकेशन बंद करना) को अपनाकर आप तुरंत अपने जीवन में अधिक शांति महसूस कर सकते हैं।'
    },
    {
      type: 'heading',
      icon: Zap,
      text: '3. अपना फोकस और प्रोडक्टिविटी सुधारें'
    },
    {
      type: 'paragraph',
      text: 'क्या आपका ध्यान बार-बार फोन की वजह से भटकता है? Peace Score आपके "फोकस टाइम" को भी ट्रैक करता है। यह आपको बताता है कि आप कितनी देर तक बिना ध्यान भटके काम कर पाते हैं। पोमोडोरो जैसी तकनीकों के सुझावों से आप अपने काम में बेहतर ध्यान केंद्रित कर पाएंगे और कम समय में अधिक काम कर पाएंगे।'
    },
     {
      type: 'heading',
      icon: Lightbulb,
      text: '4. बेहतर नींद की गुणवत्ता पाएं'
    },
    {
      type: 'paragraph',
      text: 'रात में स्क्रीन का उपयोग आपकी नींद के पैटर्न को बाधित कर सकता है। Peace Score आपकी नींद की आदतों का विश्लेषण करता है और "सोने से एक घंटा पहले स्क्रीन बंद करें" जैसे सरल लेकिन प्रभावी सुझाव देता है। अच्छी नींद आपके समग्र स्वास्थ्य और मानसिक शांति के लिए बेहद जरूरी है।'
    },
     {
      type: 'heading',
      icon: BadgeCheck,
      text: '5. छोटे, व्यावहारिक कदमों से बड़े बदलाव लाएं'
    },
    {
      type: 'paragraph',
      text: 'Peace Score आपको बड़ी-बड़ी सलाहें नहीं देता। इसके बजाय, यह छोटे, प्रबंधनीय और व्यक्तिगत सुझाव देता है जिन्हें आप तुरंत लागू कर सकते हैं। ये छोटे-छोटे कदम समय के साथ मिलकर एक बड़ा सकारात्मक बदलाव लाते हैं और आपको एक स्वस्थ डिजिटल जीवनशैली बनाने में मदद करते हैं।'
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
              const Icon = block.icon;
              return (
                <h2 key={index} className="font-headline text-2xl font-bold mt-10 mb-4 flex items-center gap-3">
                  {Icon && <Icon className="h-6 w-6 text-primary" />}
                  {block.text}
                </h2>
              );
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
