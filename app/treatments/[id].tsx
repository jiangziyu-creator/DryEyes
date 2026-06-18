import { useCallback, useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import {
  deleteTreatment,
  fetchTreatmentById,
} from "@/services/treatmentService";
import type { Treatment } from "@/types/treatment";
import { fetchLogs, logTreatment } from "@/services/logService";
import { successImpact } from "@/lib/haptics";
import {
  calculateBestStreak,
  calculateCompliancePercent,
  calculateCurrentStreak,
} from "@/utils/treatmentStats";

type LogItem = {
  id?: string;
  treatment_id: string;
  log_date?: string | null;
  logged_at?: string | null;
};

export default function TreatmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [userId, setUserId] = useState<string | null>(null);
  const [treatment, setTreatment] = useState<Treatment | null>(null);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [logging, setLogging] = useState(false);

  async function loadTreatment() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    if (!id) return;

    setUserId(data.user.id);

    try {
      const result = await fetchTreatmentById(data.user.id, id);
      const logResult = await fetchLogs(data.user.id, 90);

      setTreatment(result);
      setLogs(logResult as LogItem[]);
    } catch (error: any) {
      Alert.alert("Could not load treatment", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTreatment();
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadTreatment();
    }, [id])
  );

  async function handleLogNow() {
    if (!userId || !treatment) return;

    setLogging(true);

    try {
      await logTreatment(userId, treatment.id);
      successImpact();
      Alert.alert("Logged ✓", `${treatment.name} was logged for today.`);
      await loadTreatment();
    } catch (error: any) {
      Alert.alert("Already logged", "This treatment is already logged for today.");
    } finally {
      setLogging(false);
    }
  }

  async function handleDelete() {
    if (!userId || !treatment) return;

    Alert.alert(
      "Delete treatment?",
      "This removes the treatment from your active plan. Past logs stay in your history.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteTreatment(userId, treatment.id);
              Alert.alert("Deleted", "Treatment removed.");
              router.replace("/(tabs)/treatments");
            } catch (error: any) {
              Alert.alert("Could not delete", error.message || "Please try again.");
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <Screen>
        <Header title="Treatment" subtitle="Loading treatment..." />
      </Screen>
    );
  }

  if (!treatment) {
    return (
      <Screen>
        <Header title="Treatment not found" subtitle="This treatment could not be loaded." />
        <SecondaryButton title="Go back" onPress={() => router.back()} />
      </Screen>
    );
  }

  const currentStreak = calculateCurrentStreak(treatment, logs);
  const bestStreak = calculateBestStreak(treatment, logs, 90);
  const compliance30 = calculateCompliancePercent(treatment, logs, 30);

  return (
    <Screen>
      <Header
        eyebrow="Treatment"
        title={treatment.name}
        subtitle="View, log, edit, history, or remove this treatment."
      />

      <View style={styles.hero}>
        <View style={styles.iconCircle}>
          <Ionicons name="medical-outline" size={30} color="#ffffff" />
        </View>
        <Text style={styles.heroTitle}>{treatment.name}</Text>
        <Text style={styles.heroText}>
          {treatment.type || "Treatment"} • {treatment.frequency || "No schedule"}
        </Text>
      </View>

      <View style={styles.statsRow}>
        <StatCard label="Current" value={`${currentStreak}`} sub="day streak" />
        <StatCard label="Best" value={`${bestStreak}`} sub="day streak" />
      </View>

      <View style={styles.card}>
        <DetailRow label="30 Day Compliance" value={compliance30 === null ? "As needed" : `${compliance30}%`} />
        <DetailRow label="Type" value={treatment.type || "Not set"} />
        <DetailRow label="Frequency" value={treatment.frequency || "Not set"} />
        <DetailRow
          label="Reminder times"
          value={
            treatment.custom_times && treatment.custom_times.length > 0
              ? treatment.custom_times.join(", ")
              : "No reminder times"
          }
        />
        <DetailRow label="Notes" value={treatment.notes || "No notes"} />
      </View>

      <PrimaryButton
        title={logging ? "Logging..." : "Log Treatment Now"}
        onPress={handleLogNow}
        disabled={logging}
      />

      <View style={{ height: 12 }} />

      <SecondaryButton
        title="View Treatment History"
        onPress={() => router.push(`/treatments/history/${treatment.id}` as any)}
      />

      <View style={{ height: 12 }} />

      <SecondaryButton
        title="Edit Treatment"
        onPress={() => router.push(`/treatments/edit/${treatment.id}` as any)}
      />

      <View style={{ height: 12 }} />

      <SecondaryButton title="Delete Treatment" onPress={handleDelete} />
    </Screen>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <View style={styles.statCard}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statSub}>{sub}</Text>
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  iconCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "900",
  },
  heroText: {
    color: "#eaf4ff",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 6,
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: theme.spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  statLabel: {
    color: theme.colors.textSoft,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 8,
  },
  statValue: {
    color: theme.colors.primary,
    fontSize: 34,
    fontWeight: "900",
  },
  statSub: {
    color: theme.colors.textSoft,
    fontSize: 13,
    fontWeight: "700",
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
    ...theme.shadow,
  },
  row: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  rowLabel: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 4,
  },
  rowValue: {
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "700",
  },
});