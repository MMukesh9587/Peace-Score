'use client';

import type { PeaceScoreResult, Recommendation } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScoreGauge } from './score-gauge';
import { ArrowLeft, Lightbulb, Share2 } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';
import { useToast } from '@/hooks/use-toast';

type ResultsDisplayProps = {
  scoreResult: PeaceScoreResult;
  recommendations: Recommendation[] | null;
  onReset: () => void;
};

export default function ResultsDisplay({ scoreResult, recommendations, onReset }: ResultsDisplayProps) {
  const { score, category, emoji } = scoreResult;
  const { toast } = useToast();

  const handleShare = async () => {
    const shareText = `My Peace Score is ${score} ${emoji} — check yours!`;
    const shareUrl = window.location.href;

    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Peace Score',
          text: shareText,
          url: shareUrl,
        });
      } catch (error) {
        if ((error as DOMException)?.name !== 'AbortError') {
          // Log only if it's not a user cancellation
          console.error('Share API error:', error);
          toast({
            title: 'Sharing failed',
            description: 'Could not share results at this time.',
            variant: 'destructive',
          });
        }
        // Do nothing if user cancelled the share (AbortError)
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        toast({
          title: 'Copied to Clipboard',
          description: 'Share text copied. You can now paste it in any app.',
        });
      } catch (error) {
        toast({
          title: 'Error',
          description: 'Could not copy to clipboard.',
          variant: 'destructive',
        });
      }
    }
  };


  return (
    <div className="w-full space-y-8 animate-in fade-in duration-500">
      <Card>
        <CardHeader className="items-center text-center">
          <CardTitle className="font-headline text-3xl">Your Peace Score</CardTitle>
          <CardDescription className="text-lg">
            {category} {emoji}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-8">
          <ScoreGauge score={score} />
          <div className="flex flex-wrap justify-center gap-4">
            <Button onClick={onReset} variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Calculate Again
            </Button>
            <Button onClick={handleShare}>
              <Share2 className="mr-2 h-4 w-4" />
              Share Results
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-center font-headline text-2xl">Personalized Recommendations</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recommendations
            ? recommendations.map((rec, index) => (
                <RecommendationCard key={index} recommendation={rec} />
              ))
            : Array.from({ length: 3 }).map((_, index) => (
                <RecommendationSkeleton key={index} />
              ))}
        </div>
      </div>
    </div>
  );
}

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="flex items-start gap-2 text-lg">
          <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-amber-500" />
          <span>{recommendation.title}</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground">{recommendation.description}</p>
        {recommendation.action && (
            <p className="mt-2 text-xs text-primary font-medium">{recommendation.action}</p>
        )}
      </CardContent>
    </Card>
  );
}

function RecommendationSkeleton() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-start gap-2">
            <Lightbulb className="mt-1 h-5 w-5 flex-shrink-0 text-amber-500" />
            <Skeleton className="h-6 w-3/4" />
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </CardContent>
    </Card>
  )
}
