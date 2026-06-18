import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { colors } from "@/constants/colors";
import { usePremium } from "@/hooks/usePremium";
import { getSubscription } from "@/services/subscriptionService";
import { configureRevenueCat, getPremiumStatus } from "@/lib/revenuecat";

export default function PaywallScreen() {
  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState<{ isPremium: boolean; plan: string } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Checking premium status...');
  const premium = usePremium();

  useEffect(() => {
    async function loadSubscription() {
      try {
        const subscriptionData = await getSubscription();
        setSubscription(subscriptionData);

        const premiumStatus = await getPremiumStatus();
        setStatusMessage(
          premiumStatus.isPremium
            ? `You are already on ${premiumStatus.plan}`
            : 'You are currently on the free plan.'
        );
      } catch {
        setStatusMessage('Could not determine premium status.');
      } finally {
        setLoading(false);
      }
    }

    loadSubscription();
  }, []);

  async function handlePurchase() {
    setLoading(true);
    try {
      await configureRevenueCat();
      const premiumStatus = await getPremiumStatus();
      premium.setPremium(premiumStatus.isPremium);
      setStatusMessage(
        premiumStatus.isPremium
          ? `Premium enabled on ${premiumStatus.plan}`
          : 'Unable to activate premium at this time.'
      );
    } catch {
      setStatusMessage('Purchase failed. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>EyeDry Premium</Text>
      <Text style={styles.subtitle}>
        More history, better reports, and guided sessions for people who want deeper
        tracking.
      </Text>

      {[
        "No ads",
        "Longer symptom and compliance history",
        "Doctor-friendly report summary",
        "Guided warm compress sessions",
        "Guided blink exercises",
        "Future air quality and pollen tools",
      ].map((feature) => (
        <View key={feature} style={styles.feature}>
          <Text style={styles.check}>✓</Text>
          <Text style={styles.featureText}>{feature}</Text>
        </View>
      ))}

      <View style={styles.priceCard}>
        <Text style={styles.price}>$2.49/month</Text>
        <Text style={styles.or}>or</Text>
        <Text style={styles.price}>$16/year</Text>
      </View>

      <Text style={styles.status}>{statusMessage}</Text>
      <PrimaryButton title={loading ? 'Loading...' : 'Start Premium'} onPress={handlePurchase} disabled={loading} />
      <SecondaryButton title="Not now" onPress={() => router.back()} />

      <Text style={styles.disclaimer}>
        EyeDry Premium does not provide medical advice, diagnosis, or treatment.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  title: { fontSize: 32, fontWeight: "900", color: colors.text },
  subtitle: { color: colors.muted, lineHeight: 22 },
  feature: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    gap: 10,
  },
  check: { color: colors.primary, fontWeight: "900" },
  featureText: { color: colors.text, fontWeight: "700" },
  priceCard: {
    backgroundColor: colors.surfaceContainer,
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
  },
  price: { fontSize: 24, fontWeight: "900", color: colors.primary },
  or: { color: colors.muted, marginVertical: 4 },
  disclaimer: {
    textAlign: "center",
    color: colors.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  status: {
    color: colors.text,
    fontSize: 14,
    marginBottom: 16,
    fontWeight: "700",
  },
});