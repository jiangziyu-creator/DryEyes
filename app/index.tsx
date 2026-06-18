import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import { useAuth } from '@/hooks/useAuth';
import Screen from '@/components/layout/Screen';
import Header from '@/components/layout/Header';
import { getProfile, getLocalDisclaimerAccepted, syncDisclaimerWithProfile } from '@/services/authService';

export default function Index() {
  const { user, loading } = useAuth();
  const [destination, setDestination] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function resolveDestination() {
      if (!user) {
        setDestination('/onboarding/welcome');
        setReady(true);
        return;
      }

      try {
        const profile = await getProfile(user.id);
        const localAccepted = await getLocalDisclaimerAccepted();

        if (profile?.accepted_disclaimer) {
          setDestination('/(tabs)/home');
          return;
        }

        if (localAccepted) {
          await syncDisclaimerWithProfile(user.id);
          setDestination('/(tabs)/home');
          return;
        }

        setDestination('/onboarding/disclaimer');
      } catch {
        setDestination('/(tabs)/home');
      } finally {
        setReady(true);
      }
    }

    resolveDestination();
  }, [user]);

  if (loading || !ready) {
    return (
      <Screen>
        <Header title="EyeDry" subtitle="Loading your care plan..." />
      </Screen>
    );
  }

  return <Redirect href={destination ?? '/onboarding/welcome'} />;
}
