import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import EducationCard from "../../components/cards/EducationCard";
import AppHeader from "../../components/layout/AppHeader";
import AppHero from "../../components/layout/AppHero";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function EducationTab() {
  return (
    <Screen>
      <AppHeader title="Learn" subtitle="Dry eye education" />

      <AppHero
        eyebrow="Knowledge base"
        title="Understand your care routine"
        body="Short lessons about dry eye habits, treatment tracking, and what to ask your eye doctor."
        icon="book-outline"
      />

      <Text style={styles.section}>Essential Care</Text>

      <EducationCard
        title="How artificial tears fit into a routine"
        description="Learn why people often use drops several times per day."
        category="Drops"
        readTime="2 min read"
        onPress={() => router.push("/education/drops" as never)}
      />

      <EducationCard
        title="Warm compress basics"
        description="A quick overview of why warm compresses are commonly used."
        category="Comfort"
        readTime="3 min read"
        onPress={() => router.push("/education/warm-compress" as never)}
      />

      <EducationCard
        title="When to call an eye doctor"
        description="Signs that your symptoms should be discussed with a professional."
        category="Safety"
        readTime="2 min read"
        onPress={() => router.push("/legal/disclaimer" as never)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    ...theme.typography.subheading,
    marginBottom: 12,
  },
});