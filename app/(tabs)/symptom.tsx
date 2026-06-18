import { Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/cards/Card";
import EmptyState from "@/components/layout/EmptyState";
import { theme } from "@/constants/theme";

export default function SymptomsTabScreen() {
  return (
    <Screen>
      <Header
        eyebrow="Symptoms"
        title="Daily symptom tracking"
        subtitle="Track dryness, burning, redness, light sensitivity, and blurry vision."
      />

      <View style={styles.hero}>
        <View>
          <Text style={styles.heroLabel}>Today</Text>
          <Text style={styles.heroTitle}>How do your eyes feel?</Text>
          <Text style={styles.heroText}>A quick check helps build useful history.</Text>
        </View>

        <View style={styles.heroIcon}>
          <Ionicons name="eye-outline" size={34} color="#fff" />
        </View>
      </View>

      <Pressable style={styles.checkCard} onPress={() => router.push("/symptoms/survey")}>
        <View style={styles.checkIcon}>
          <Ionicons name="clipboard-outline" size={24} color={theme.colors.primary} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.checkTitle}>Start symptom check</Text>
          <Text style={styles.checkText}>Takes less than a minute.</Text>
        </View>

        <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} />
      </Pressable>

      <Card style={styles.infoCard}>
        <Text style={styles.infoTitle}>What you will track</Text>
        <Text style={styles.infoText}>• Dryness</Text>
        <Text style={styles.infoText}>• Burning</Text>
        <Text style={styles.infoText}>• Redness</Text>
        <Text style={styles.infoText}>• Light sensitivity</Text>
        <Text style={styles.infoText}>• Blurry vision</Text>
      </Card>

      <EmptyState
        icon="stats-chart-outline"
        title="History appears after checks"
        subtitle="After you complete symptom checks, progress patterns will show on the Progress tab."
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...theme.shadow,
  },
  heroLabel: {
    color: "#eaf4ff",
    fontSize: 13,
    fontWeight: "800",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "900",
    maxWidth: 220,
  },
  heroText: {
    color: "#eaf4ff",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: 6,
  },
  heroIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  checkCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...theme.shadow,
  },
  checkIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  checkTitle: {
    color: theme.colors.text,
    fontSize: 17,
    fontWeight: "900",
  },
  checkText: {
    color: theme.colors.textSoft,
    fontSize: 14,
    fontWeight: "700",
  },
  infoCard: {
    marginBottom: theme.spacing.lg,
  },
  infoTitle: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: theme.spacing.sm,
  },
  infoText: {
    color: theme.colors.textSoft,
    fontSize: 15,
    lineHeight: 24,
    fontWeight: "700",
  },
});