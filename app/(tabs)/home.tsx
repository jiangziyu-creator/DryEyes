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
import BadgeCard from "@/components/cards/BadgeCard";
import Card from "@/components/cards/Card";
import EmptyState from "@/components/layout/EmptyState";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import ComplianceBar from "@/components/progress/ComplianceBar";
import { theme } from "@/constants/theme";
import { BADGES } from "@/constants/badges";
import { supabase } from "@/lib/supabase";
import { fetchDashboardAnalytics } from "@/services/analyticsService";
import { logTreatment } from "@/services/logService";
import { Treatment } from "@/types/treatment";
import { TreatmentLog } from "@/types/log";
import { useSymptomStore } from "@/store/symptomStore";
import { useTreatmentStore } from "@/store/treatmentStore";
import { successImpact } from "@/lib/haptics";
import { percent } from "@/utils/formatters";
import { todayISO } from "@/utils/dates";

function getTreatmentEmoji(type?: string | null) {
  const value = type?.toLowerCase() ?? "";

  if (value.includes("drop")) return "💧";
  if (value.includes("gel")) return "🧴";
  if (value.includes("compress")) return "♨️";
  if (value.includes("wipe") || value.includes("lid")) return "🧼";
  if (value.includes("mask")) return "😴";

  return "👁️";
}

function getScheduledCount(treatments: Treatment[]) {
  return treatments.reduce((total, treatment) => {
    if (treatment.frequency === "as_needed") return total;

    const customTimes = Array.isArray(treatment.custom_times)
      ? treatment.custom_times
      : [];

    return total + Math.max(customTimes.length, 1);
  }, 0);
}

export default function HomeScreen() {
  const treatmentStore = useTreatmentStore();
  const symptomStore = useSymptomStore();
  const [userId, setUserId] = useState<string | null>(null);
  const [treatments, setTreatments] = useState<Treatment[]>(treatmentStore.treatments);
  const [logs, setLogs] = useState<TreatmentLog[]>(treatmentStore.logs);
  const [loading, setLoading] = useState(true);
  const [loggingId, setLoggingId] = useState<string | null>(null);
  const [completeToday, setCompleteToday] = useState(0);
  const [remainingToday, setRemainingToday] = useState(0);

  async function loadHome() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    setUserId(data.user.id);

    try {
      const dashboard = await fetchDashboardAnalytics(data.user.id);

      setTreatments(dashboard.treatments);
      setLogs(dashboard.logs);
      setCompleteToday(dashboard.completeToday);
      setRemainingToday(dashboard.remainingToday);
      treatmentStore.setTreatments(dashboard.treatments);
      treatmentStore.setLogs(dashboard.logs);
      symptomStore.setSymptoms(dashboard.symptoms);
    } catch (error: any) {
      Alert.alert("Could not load home", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadHome();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadHome();
    }, [])
  );

  async function handleLogTreatment(treatment: Treatment) {
    if (!userId) return;

    try {
      setLoggingId(treatment.id);
      await logTreatment(userId, treatment.id);
      successImpact();
      await loadHome();
    } catch (error: any) {
      Alert.alert("Already logged", "This treatment is already logged for today.");
    } finally {
      setLoggingId(null);
    }
  }

  const todayLogs = useMemo(() => {
    return logs.filter((log) => log.log_date === todayISO());
  }, [logs]);

  const getConsecutiveStreak = (dates: string[]) => {
    const sorted = Array.from(new Set(dates)).sort();
    let best = 0;
    let streak = 0;

    for (let i = 0; i < sorted.length; i += 1) {
      if (i === 0) {
        streak = 1;
      } else {
        const current = new Date(sorted[i]).getTime();
        const previous = new Date(sorted[i - 1]).getTime();
        const difference = current - previous;

        streak = difference === 24 * 60 * 60 * 1000 ? streak + 1 : 1;
      }

      best = Math.max(best, streak);
    }

    return best;
  };

  const scheduledCount = getScheduledCount(treatments);
  const completedCount = todayLogs.length;
  const compliance =
    scheduledCount <= 0
      ? 0
      : Math.min(100, Math.round((completedCount / scheduledCount) * 100));

  const nextTreatments = treatments.slice(0, 4);
  const milestoneBadges = BADGES.slice(0, 4);

  if (loading) {
    return (
      <Screen scroll={false}>
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading EyeDry...</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <Header
        eyebrow="Today"
        title="Keep your eyes on track"
        subtitle="Log treatments quickly and check your daily progress."
      />

      <View style={styles.heroCard}>
        <View style={styles.heroDecor} />
        <View style={styles.heroTop}>
          <View>
            <Text style={styles.heroLabel}>Today&apos;s progress</Text>
            <Text style={styles.heroPercent}>{percent(compliance)}</Text>
          </View>

          <View style={styles.heroIcon}>
            <Ionicons name="water" size={30} color="#ffffff" />
          </View>
        </View>

        <ComplianceBar percent={compliance} height={12} />

        <Text style={styles.heroText}>
          {completedCount} of {scheduledCount} scheduled treatments logged today.
        </Text>

        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Completed: {completeToday}</Text>
          <Text style={styles.summaryText}>Remaining: {remainingToday}</Text>
        </View>
      </View>

      <View style={styles.quickRow}>
        <Pressable
          style={styles.quickCard}
          onPress={() => router.push("/symptoms/survey")}
        >
          <Ionicons name="clipboard-outline" size={24} color={theme.colors.primary} />
          <Text style={styles.quickTitle}>Symptoms</Text>
          <Text style={styles.quickText}>Daily check</Text>
        </Pressable>

        <Pressable
          style={styles.quickCard}
          onPress={() => router.push("/(tabs)/progress")}
        >
          <Ionicons name="stats-chart-outline" size={24} color={theme.colors.primary} />
          <Text style={styles.quickTitle}>Progress</Text>
          <Text style={styles.quickText}>7 day view</Text>
        </Pressable>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Log now</Text>
        <Pressable onPress={() => router.push("/(tabs)/treatments")}>
          <Text style={styles.sectionLink}>View all</Text>
        </Pressable>
      </View>

      {treatments.length === 0 ? (
        <EmptyState
          icon="water-outline"
          title="No treatments yet"
          subtitle="Add drops, gel, warm compresses, lid wipes, or masks to start tracking."
          buttonTitle="Add Treatment"
          onPress={() => router.push("/treatments/add")}
        />
      ) : (
        nextTreatments.map((treatment) => {
          const loggedToday = todayLogs.some(
            (log) => log.treatment_id === treatment.id
          );

          return (
            <Card key={treatment.id} style={styles.treatmentCard}>
              <View style={styles.treatmentLeft}>
                <View style={styles.emojiCircle}>
                  <Text style={styles.emoji}>{getTreatmentEmoji(treatment.type)}</Text>
                </View>

                <View style={{ flex: 1 }}>
                  <Text style={styles.treatmentName}>{treatment.name}</Text>
                  <Text style={styles.treatmentMeta}>
                    {(treatment.type || "Treatment").replace(/_/g, " ")}
                  </Text>
                </View>
              </View>

              <Pressable
                style={[
                  styles.logButton,
                  loggedToday && styles.loggedButton,
                ]}
                onPress={() => handleLogTreatment(treatment)}
                disabled={loggingId === treatment.id || loggedToday}
              >
                <Ionicons
                  name={loggedToday ? "checkmark" : "add"}
                  size={18}
                  color="#ffffff"
                />
                <Text style={styles.logButtonText}>
                  {loggingId === treatment.id
                    ? "..."
                    : loggedToday
                      ? "Done"
                      : "Log"}
                </Text>
              </Pressable>
            </Card>
          );
        })
      )}
      <PrimaryButton
        title="Add Treatment"
        onPress={() => router.push("/treatments/add")}
        style={styles.addButton}
      />

      <View style={styles.milestoneSection}>
        <Text style={styles.milestoneTitle}>Milestones</Text>
        <View style={styles.milestoneGrid}>
          {milestoneBadges.map((badge) => (
            <View key={badge.id} style={styles.milestoneItem}>
              <BadgeCard title={badge.title} description={badge.description} />
            </View>
          ))}
        </View>
      </View>

      <View style={styles.disclaimerCard}>
        <Ionicons
          name="shield-checkmark-outline"
          size={20}
          color={theme.colors.primary}
        />
        <Text style={styles.disclaimerText}>
          EyeDry is for education and tracking only. It does not provide medical
          advice, diagnosis, or treatment.
        </Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  loadingText: {
    color: theme.colors.textSoft,
    fontSize: 15,
    fontWeight: "700",
  },
  heroCard: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    ...theme.shadow,
    position: 'relative',
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  heroLabel: {
    color: "#eaf4ff",
    fontSize: 14,
    fontWeight: "800",
  },
  heroPercent: {
    color: "#ffffff",
    fontSize: 44,
    lineHeight: 50,
    fontWeight: "900",
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroDecor: {
    position: 'absolute',
    right: -24,
    top: -24,
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.06)'
  },
  heroText: {
    color: "#eaf4ff",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: theme.spacing.md,
  },
  quickRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  quickCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 110,
  },
  quickTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
    marginTop: 8,
  },
  quickText: {
    color: theme.colors.textSoft,
    fontSize: 13,
    fontWeight: "700",
    marginTop: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900",
  },
  sectionLink: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "900",
  },
  treatmentCard: {
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  treatmentLeft: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  emojiCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 22,
  },
  treatmentName: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
  },
  treatmentMeta: {
    color: theme.colors.textSoft,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
    marginTop: 2,
  },
  logButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  loggedButton: {
    backgroundColor: theme.colors.success,
  },
  logButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "900",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: theme.spacing.md,
  },
  summaryText: {
    color: "rgba(255,255,255,0.87)",
    fontSize: 13,
    fontWeight: "700",
  },
  milestoneSection: {
    marginBottom: theme.spacing.lg,
    paddingBottom: theme.spacing.sm,
  },
  milestoneTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
    marginBottom: theme.spacing.sm,
  },
  milestoneGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: 'space-between',
  },
  milestoneItem: {
    width: '48%',
    marginBottom: theme.spacing.sm,
  },
  disclaimerCard: {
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
  addButton: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.md,
    width: '100%',
  },
});