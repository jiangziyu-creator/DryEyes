import { useState } from 'react';
import { Alert, Text, View, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import Screen from '@/components/layout/Screen';
import Header from '@/components/layout/Header';
import PrimaryButton from '@/components/buttons/PrimaryButton';
import { MEDICAL_DISCLAIMER } from '@/constants/legal';
import { supabase } from '@/lib/supabase';
import {
  syncDisclaimerWithProfile,
  setLocalDisclaimerAccepted,
} from '@/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function Disclaimer() {
  const [loading, setLoading] = useState(false);
  const authStore = useAuthStore();

  async function handleAccept() {
    try {
      setLoading(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      authStore.setAccepted(true);

      if (!user) {
        await setLocalDisclaimerAccepted(true);
        router.push('/onboarding/goal-selection');
        return;
      }

      await syncDisclaimerWithProfile(user.id);
      router.replace('/(tabs)/home');
    } catch (error: any) {
      Alert.alert('Could not accept disclaimer', error.message || 'Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <Header title="Before you start" subtitle="EyeDry keeps tracking simple and safe." />
      <View style={styles.content}>
        <Text style={styles.body}>{MEDICAL_DISCLAIMER}</Text>
        <PrimaryButton
          title={loading ? 'Saving...' : 'I understand'}
          onPress={handleAccept}
          disabled={loading}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 20 },
  body: { fontSize: 18, lineHeight: 28, color: '#333' },
});