import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import SecondaryButton from "../../components/buttons/SecondaryButton";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import AppHero from "../../components/layout/AppHero";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function PaywallScreen() {
  return (
    <Screen>
      <AppHeader title="Premium" subtitle="More history and reports" back />

      <AppHero
        eyebrow="Eye Dry Premium"
        title="See longer trends and prepare better visit summaries"
        body="Premium is a placeholder for now. RevenueCat can be added later."
        icon="sparkles-outline"
      />

      {["No ads", "Longer progress history", "Compliance and symptom comparison", "Doctor-friendly report summary"].map((item) => (
        <Card key={item} style={styles.feature}>
          <Text style={styles.featureText}>{item}</Text>
        </Card>
      ))}

      <View style={styles.buttons}>
        <PrimaryButton title="Coming Soon" icon="lock-closed-outline" onPress={() => {}} disabled />
        <SecondaryButton title="Back to Settings" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  feature: {
    marginBottom: 10,
  },
  featureText: {
    ...theme.typography.label,
  },
  buttons: {
    gap: 10,
    marginTop: 10,
  },
});