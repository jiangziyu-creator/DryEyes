import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import EmptyState from "@/components/layout/EmptyState";
import TreatmentCard from "@/components/cards/TreatmentCard";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { fetchTreatments } from "@/services/treatmentService";
import type { Treatment } from "@/types/treatment";

function cleanType(type?: string | null) {
  return type ? type.replace(/_/g, " ") : "Other";
}

export default function TreatmentsScreen() {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadTreatments() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    try {
      const result = await fetchTreatments(data.user.id);
      setTreatments(result);
    } catch (error: any) {
      Alert.alert("Could not load treatments", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTreatments();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadTreatments();
    }, [])
  );

  const stats = useMemo(() => {
    const scheduled = treatments.filter((t) => t.frequency !== "as_needed").length;
    const asNeeded = treatments.filter((t) => t.frequency === "as_needed").length;
    return { total: treatments.length, scheduled, asNeeded };
  }, [treatments]);

  return (
    <Screen>
      <Header
        eyebrow="Treatment Plan"
        title="Your treatments"
        subtitle="Keep every drop, gel, compress, wipe, and mask routine organized."
      />

      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Ionicons name="medical-outline" size={28} color="#fff" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>Care plan overview</Text>
          <Text style={styles.heroText}>
            Track only what your eye doctor or optometrist told you to use.
          </Text>
        </View>
      </View>

      <View style={styles.statRow}>
        <Stat label="Total" value={stats.total} />
        <Stat label="Scheduled" value={stats.scheduled} />
        <Stat label="As needed" value={stats.asNeeded} />
      </View>

      <Pressable style={styles.addCard} onPress={() => router.push("/treatments/add")}>
        <View style={styles.addIcon}>
          <Ionicons name="add" size={24} color="#fff" />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.addTitle}>Add Treatment</Text>
          <Text style={styles.addText}>Create reminders and tracking for a new routine.</Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} />
      </Pressable>

      {loading ? (
        <View style={styles.loadingCard}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading treatments...</Text>
        </View>
      ) : treatments.length === 0 ? (
        <EmptyState
          icon="water-outline"
          title="No treatments yet"
          subtitle="Add your first treatment to start tracking your dry eye routine."
          buttonTitle="Add Treatment"
          onPress={() => router.push("/treatments/add")}
        />
      ) : (
        <>
          <Text style={styles.sectionTitle}>Active treatments</Text>

          {treatments.map((treatment) => (
            <TreatmentCard
              key={treatment.id}
              id={treatment.id}
              name={treatment.name}
              type={cleanType(treatment.type)}
              frequency={treatment.frequency}
              notes={treatment.notes}
              onPress={() => router.push(`/treatments/${treatment.id}`)}
            />
          ))}
        </>
      )}

      <View style={styles.disclaimer}>
        <Ionicons name="information-circle-outline" size={19} color={theme.colors.primary} />
        <Text style={styles.disclaimerText}>
          EyeDry tracks your plan. It does not recommend or prescribe treatments.
        </Text>
      </View>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    ...theme.shadow,
  },
  heroIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: { color: "#fff", fontSize: 22, fontWeight: "900" },
  heroText: {
    color: "#eaf4ff",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: 3,
  },
  statRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: theme.spacing.lg,
  },
  stat: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
  },
  statValue: { color: theme.colors.primary, fontSize: 25, fontWeight: "900" },
  statLabel: {
    color: theme.colors.textSoft,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 2,
    textAlign: "center",
  },
  addCard: {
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
  addIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  addTitle: { color: theme.colors.text, fontSize: 17, fontWeight: "900" },
  addText: {
    color: theme.colors.textSoft,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 2,
  },
  loadingCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  loadingText: { color: theme.colors.textSoft, fontWeight: "700" },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: theme.spacing.sm,
  },
  disclaimer: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginTop: theme.spacing.lg,
    flexDirection: "row",
    gap: 10,
  },
  disclaimerText: {
    flex: 1,
    color: theme.colors.primaryDark,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
  },
});