import { useCallback, useEffect, useState } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { fetchLogs } from "@/services/logService";
import { fetchTreatmentById } from "@/services/treatmentService";
import type { Treatment } from "@/types/treatment";
import {
  buildTreatmentHistory,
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

export default function TreatmentHistoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [treatment, setTreatment] = useState<Treatment | null>(null);
  const [logs, setLogs] = useState<LogItem[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadHistory() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    if (!id) return;

    try {
      const treatmentResult = await fetchTreatmentById(data.user.id, id);
      const logResult = await fetchLogs(data.user.id, 90);

      setTreatment(treatmentResult);
      setLogs(logResult as LogItem[]);
    } catch (error: any) {
      Alert.alert("Could not load history", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHistory();
  }, [id]);

  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [id])
  );

  if (loading) {
    return (
      <Screen>
        <Header title="Treatment History" subtitle="Loading history..." />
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

  const history = buildTreatmentHistory(treatment, logs, 30);
  const currentStreak = calculateCurrentStreak(treatment, logs);
  const bestStreak = calculateBestStreak(treatment, logs, 90);
  const compliance30 = calculateCompliancePercent(treatment, logs, 30);

  return (
    <Screen>
      <Header
        eyebrow="History"
        title={treatment.name}
        subtitle="Review your recent treatment consistency."
      />

      <View style={styles.statsRow}>
        <StatCard label="Current Streak" value={`${currentStreak}`} sub="days" />
        <StatCard label="Best Streak" value={`${bestStreak}`} sub="days" />
      </View>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>30 Day Compliance</Text>
        <Text style={styles.bigValue}>
          {compliance30 === null ? "As needed" : `${compliance30}%`}
        </Text>
        <Text style={styles.body}>
          Compliance counts days where this treatment was logged at least once.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Recent History</Text>

      {history.map((item) => (
        <View key={item.date} style={styles.historyRow}>
          <View>
            <Text style={styles.historyLabel}>{item.label}</Text>
            <Text style={styles.historyDate}>{item.date}</Text>
          </View>

          <View
            style={[
              styles.statusPill,
              item.status === "done" && styles.donePill,
              item.status === "missed" && styles.missedPill,
            ]}
          >
            <Ionicons
              name={
                item.status === "done"
                  ? "checkmark-circle"
                  : item.status === "missed"
                  ? "close-circle"
                  : "remove-circle"
              }
              size={18}
              color={
                item.status === "done"
                  ? theme.colors.success
                  : item.status === "missed"
                  ? theme.colors.danger
                  : theme.colors.muted
              }
            />
            <Text
              style={[
                styles.statusText,
                item.status === "done" && styles.doneText,
                item.status === "missed" && styles.missedText,
              ]}
            >
              {item.status === "done"
                ? "Logged"
                : item.status === "missed"
                ? "Missed"
                : "As needed"}
            </Text>
          </View>
        </View>
      ))}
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
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.body}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
    ...theme.shadow,
  },
  cardLabel: {
    color: theme.colors.textSoft,
    fontSize: 13,
    fontWeight: "900",
    marginBottom: 8,
  },
  statValue: {
    color: theme.colors.primary,
    fontSize: 36,
    fontWeight: "900",
  },
  bigValue: {
    color: theme.colors.primary,
    fontSize: 42,
    fontWeight: "900",
    marginBottom: 6,
  },
  body: {
    color: theme.colors.textSoft,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 12,
  },
  historyRow: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  historyLabel: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
  },
  historyDate: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  statusPill: {
    borderRadius: theme.radius.pill,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    backgroundColor: theme.colors.surfaceContainerLow,
  },
  donePill: {
    backgroundColor: theme.colors.successSoft,
  },
  missedPill: {
    backgroundColor: theme.colors.dangerSoft,
  },
  statusText: {
    color: theme.colors.muted,
    fontSize: 13,
    fontWeight: "900",
  },
  doneText: {
    color: theme.colors.success,
  },
  missedText: {
    color: theme.colors.danger,
  },
});