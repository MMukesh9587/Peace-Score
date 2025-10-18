'use client';

import { useEffect, useState } from 'react';
import type { PeaceScoreInput, PeaceScoreResult, Recommendation } from '@/lib/types';
import { calculatePeaceScore } from '@/lib/scoring';
import { getRecommendationsAction } from './actions';
import InputForm from '@/components/peace-score/input-form';
import ResultsDisplay from '@/components/peace-score/results-display';
import { useToast } from '@/hooks/use-toast';

type View = 'form' | 'results';

export default function Home() {
  const [view, setView] = useState<View>('form');
  const [scoreResult, setScoreResult] = useState<PeaceScoreResult | null>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // On initial load, try to get the score from localStorage
    const savedResult = localStorage.getItem('peaceScoreResult');
    const savedRecs = localStorage.getItem('peaceScoreRecommendations');

    if (savedResult && savedRecs) {
      setScoreResult(JSON.parse(savedResult));
      setRecommendations(JSON.parse(savedRecs));
      setView('results');
    }
  }, []);

  const handleCalculate = async (data: PeaceScoreInput) => {
    setIsLoading(true);
    setRecommendations(null); // Reset recommendations for loading state

    // Calculate score immediately
    const result = calculatePeaceScore(data);
    setScoreResult(result);
    setView('results');
    setIsLoading(false);

    // Save score to localStorage
    localStorage.setItem('peaceScoreResult', JSON.stringify(result));

    // Fetch AI recommendations in the background
    try {
      const recs = await getRecommendationsAction(data);
      setRecommendations(recs);
      // Save recommendations to localStorage
      localStorage.setItem('peaceScoreRecommendations', JSON.stringify(recs));
    } catch (e) {
      console.error(e);
      toast({
        title: 'Error',
        description: 'Could not fetch AI recommendations. Using standard suggestions.',
        variant: 'destructive',
      });
      // Fallback is handled within the server action
      const recs = await getRecommendationsAction(data);
      setRecommendations(recs);
      // Save fallback recommendations to localStorage
      localStorage.setItem('peaceScoreRecommendations', JSON.stringify(recs));
    }
  };

  const handleReset = () => {
    // Clear state and localStorage
    setView('form');
    setScoreResult(null);
    setRecommendations(null);
    localStorage.removeItem('peaceScoreResult');
    localStorage.removeItem('peaceScoreRecommendations');
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 md:py-12">
      {view === 'form' && <InputForm onSubmit={handleCalculate} isLoading={isLoading} />}
      {view === 'results' && scoreResult && (
        <ResultsDisplay
          scoreResult={scoreResult}
          recommendations={recommendations}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
