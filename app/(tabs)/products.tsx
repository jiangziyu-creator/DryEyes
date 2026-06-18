import React from "react";
import { StyleSheet, Text } from "react-native";
import ProductCard from "../../components/cards/ProductCard";
import RoutineTimerCard from "../../components/cards/RoutineTimerCard";
import AppHeader from "../../components/layout/AppHeader";
import AppHero from "../../components/layout/AppHero";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function ProductsTab() {
  return (
    <Screen>
      <AppHeader title="Products" subtitle="Routine support" />

      <AppHero
        eyebrow="Care tools"
        title="Keep helpful supplies easy to find"
        body="Product cards are placeholders for future reorder links. Eye Dry does not prescribe or recommend treatments."
        icon="bag-outline"
      />

      <RoutineTimerCard title="Warm Compress Relief" minutes={10} />

      <Text style={styles.section}>Common routine items</Text>

      <ProductCard
        title="Preservative-Free Artificial Tears"
        description="Commonly used drops for dry eye routines."
        price="Reorder placeholder"
        category="Drops"
      />

      <ProductCard
        title="Warm Compress Mask"
        description="Reusable mask for a warm compress routine."
        price="Reorder placeholder"
        category="Comfort"
      />

      <ProductCard
        title="Lid Wipes"
        description="Useful for eyelid hygiene routines."
        price="Reorder placeholder"
        category="Lid care"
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