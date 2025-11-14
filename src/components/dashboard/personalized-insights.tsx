'use client';

import { getPersonalizedHealthInsights } from '@/ai/flows/personalized-health-insights';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser } from '@/context/user-context';
import { useEffect, useState } from 'react';

export default function PersonalizedInsights() {
  const { user } = useUser();
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (user) {
      const fetchInsights = async () => {
        setIsLoading(true);
        setError(null);
        try {
          const result = await getPersonalizedHealthInsights({
            gender: user.gender,
            heightCm: user.heightCm,
            weightKg: user.weightKg,
            age: user.age,
            demographic: user.demographic,
            existingHealthIssues: user.existingHealthIssues || '',
          });
          setInsights(result.insights);
        } catch (e) {
          setError('Failed to load health insights. Please try again later.');
          console.error(e);
        } finally {
          setIsLoading(false);
        }
      };
      fetchInsights();
    }
  }, [user]);

  if (isLoading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-5/6" />
      </div>
    );
  }

  if (error) {
    return <p className="text-sm text-destructive">{error}</p>;
  }

  return <p className="text-muted-foreground">{insights}</p>;
}
