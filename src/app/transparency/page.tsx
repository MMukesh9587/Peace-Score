import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { BadgeCheck, Zap, ShieldCheck, HeartPulse, GaugeCircle, Lightbulb } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About & Transparency — Peace Score',
  description: 'Learn how the Peace Score is calculated and about the features of this tool.',
};

const Feature = ({ icon: Icon, title, description }: { icon: React.ElementType, title: string, description: string }) => (
    <div className="flex items-start gap-4">
        <Icon className="h-8 w-8 flex-shrink-0 text-primary" />
        <div>
            <h3 className="text-lg font-semibold text-foreground">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
        </div>
    </div>
);

const creatorJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mukesh Kumar Yogi',
  url: 'https://peacescore.netlify.app/transparency',
  image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_BXmz0vq7Ke0_UTIVGnKxrlFUXzOU9jyv-EDwrtzR8Ib06sqbdm6D3BQMjOv4LHWhDjSi1G_9ELzDPOpGjm3U2GRNnRLc9-m4Sa_I-ByjJkXpuSHnaVwEWKCWRAS1vSdigM4mnvaEJttvytp-Anlb2-bndXVuhsTEXS3k94F-47EgnQVggQMtk_PYmmyB/s320/Mukesh%20Kumar%20Yogi.jpg',
  jobTitle: 'Developer',
  description: 'A passionate developer dedicated to creating tools that promote digital well-being.',
  knowsAbout: ['Digital Wellness', 'Web Development', 'React', 'Next.js', 'Mental Health Technology']
};


export default function TransparencyPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12 space-y-8">
       <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(creatorJsonLd) }}
        />
      <Card>
        <CardHeader>
          <CardTitle as="h1" className="font-headline text-3xl">About & Transparency</CardTitle>
          <p className="text-muted-foreground">
            Welcome to Peace Score! Our mission is to help you find a healthier balance with your digital life through awareness and actionable insights.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">The Creator</h2>
                <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg_BXmz0vq7Ke0_UTIVGnKxrlFUXzOU9jyv-EDwrtzR8Ib06sqbdm6D3BQMjOv4LHWhDjSi1G_9ELzDPOpGjm3U2GRNnRLc9-m4Sa_I-ByjJkXpuSHnaVwEWKCWRAS1vSdigM4mnvaEJttvytp-Anlb2-bndXVuhsTEXS3k94F-47EgnQVggQMtk_PYmmyB/s320/Mukesh%20Kumar%2-bndXVuhsTEXS3k94F-47EgnQVggQMtk_PYmmyB/s320/Mukesh%20Kumar%20Yogi.jpg" alt="Mukesh Kumar Yogi, creator of Peace Score" data-ai-hint="portrait person" />
                        <AvatarFallback>MKY</AvatarFallback>
                    </Avatar>
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-xl font-bold">Mukesh Kumar Yogi</h3>
                            <BadgeCheck className="h-6 w-6 text-blue-500" />
                        </div>
                        <p className="text-muted-foreground">This tool was built by Mukesh Kumar Yogi, a passionate developer dedicated to creating tools that promote digital well-being.</p>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">How It Works</h2>
                <p className="text-muted-foreground mb-4">
                    The Peace Score is a single, easy-to-understand metric (0-100) that reflects your digital well-being. It's calculated based on six key digital habits. We weigh each factor to create a balanced score that accurately represents your level of digital overload. This entire calculation happens on your device—your data never leaves your browser.
                </p>
            </div>

            <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Key Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Feature
                        icon={GaugeCircle}
                        title="Instant Peace Score"
                        description="Get a score from 0-100 that tells you your digital stress level."
                    />
                    <Feature
                        icon={Lightbulb}
                        title="Personalized Tips"
                        description="Receive simple, actionable recommendations to reduce digital overload."
                    />
                     <Feature
                        icon={ShieldCheck}
                        title="100% Private"
                        description="All calculations happen in your browser. Your data is never saved on our servers."
                    />
                    <Feature
                        icon={Zap}
                        title="Fast & Simple"
                        description="A clean, mobile-first interface gets you your score in under a minute."
                    />
                </div>
            </div>

             <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Benefits of Using Peace Score</h2>
                 <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li><strong className="text-foreground">Increase Awareness:</strong> Understand how your digital habits affect your well-being.</li>
                    <li><strong className="text-foreground">Reduce Stress:</strong> Lower digital-related anxiety by taking small, manageable steps.</li>
                    <li><strong className="text-foreground">Improve Focus:</strong> Learn techniques to reclaim your attention from digital distractions.</li>
                    <li><strong className="text-foreground">Enhance Sleep:</strong> Get tips to improve your sleep quality by managing screen time before bed.</li>
                </ul>
            </div>

        </CardContent>
      </Card>
    </div>
  );
}
