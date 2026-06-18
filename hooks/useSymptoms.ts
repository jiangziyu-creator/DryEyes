import { useCallback, useEffect, useState } from 'react';
import { useAuth } from './useAuth';
import { fetchSymptomLogs } from '@/services/symptomService';
import { SymptomLog } from '@/types/symptoms';

export function useSymptoms() {
  const { user } = useAuth();
  const [symptoms, setSymptoms] = useState<SymptomLog[]>([]);

  const refresh = useCallback(async () => {
    if (user) {
      setSymptoms(await fetchSymptomLogs(user.id));
    }
  }, [user?.id]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { symptoms, refresh, user };
}
