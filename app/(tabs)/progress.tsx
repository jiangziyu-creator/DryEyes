import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import DoctorHeader from "@/components/layout/DoctorHeader";
import Card from "@/components/cards/Card";
import ComplianceBar from "@/components/progress/ComplianceBar";
import EmptyState from "@/components/layout/EmptyState";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";
import { fetchLogs } from "@/services/logService";
import type { TreatmentLog } from "@/types/log";
import { fetchSymptomLogs, SymptomLog } from "@/services/symptomService";
import { getLastNDays, formatShortDate } from "@/utils/dates";

function symptomAverage(log?: SymptomLog) {
  if (!log) return null;

  return Math.round(
    (Number(log.dryness ?? 0) +
      Number(log.burning ?? 0) +
      Number(log.redness ?? 0) +
      Number(log.light_sensitivity ?? 0) +
      Number(log.blurry_vision ?? 0)) /
      5
  );
}

export default function ProgressScreen() {
  const [logs, setLogs] = useState<TreatmentLog[]>([]);
  const [symptoms, setSymptoms] = useState<SymptomLog[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadProgress() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    try {
      const [logResult, symptomResult] = await Promise.all([
        fetchLogs(data.user.id, 7),
        fetchSymptomLogs(data.user.id, 7),
      ]);

      setLogs(logResult);
      setSymptoms(symptomResult);
    } catch (error: any) {
      Alert.alert("Could not load progress", error.message || "Please try again.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProgress();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProgress();
    }, [])
  );

  const days = getLastNDays(7);

  const totalLogs = logs.length;
  const symptomChecks = symptoms.length;

  const averageSymptoms = useMemo(() => {
    if (symptoms.length === 0) return null;
    const total = symptoms.reduce((sum, log) => sum + (symptomAverage(log) ?? 0), 0);
    return Math.round(total / symptoms.length);
  }, [symptoms]);

  if (loading) {
    return (
      <Screen scroll={false}>
        <View style={styles.center}>
          <ActivityIndicator color={theme.colors.primary} />
          <Text style={styles.loadingText}>Loading progress...</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen>
      <DoctorHeader
        clinic="DryEyes Clinic"
        patient="Your 7 day picture"
        subtitle="See treatment consistency and symptom tracking together."
        onShare={() => console.log('share report')}
      />

      <View style={styles.hero}>
        <View>
          <Text style={styles.heroLabel}>Treatment logs</Text>
          <Text style={styles.heroNumber}>{totalLogs}</Text>
          <Text style={styles.heroText}>logged this week</Text>
        </View>

        <View style={styles.heroDivider} />

        <View>
          <Text style={styles.heroLabel}>Avg symptoms</Text>
          <Text style={styles.heroNumber}>
            {averageSymptoms === null ? "—" : averageSymptoms}
          </Text>
          <Text style={styles.heroText}>
            {averageSymptoms === null ? "no data yet" : "out of 10"}
          </Text>
        </View>
      </View>

      <View style={styles.quickRow}>
        <MetricCard label="Treatment days" value={`${new Set(logs.map((l) => l.log_date)).size}/7`} />
        <MetricCard label="Symptom checks" value={`${symptomChecks}/7`} />
      </View>

      <Text style={styles.sectionTitle}>Daily timeline</Text>

      {logs.length === 0 && symptoms.length === 0 ? (
        <EmptyState
          icon="stats-chart-outline"
          title="No progress yet"
          subtitle="Log treatments and symptoms to see your progress here."
          buttonTitle="Go to Home"
          onPress={() => router.push("/(tabs)/home")}
        />
      ) : (
        days.map((day) => {
          const dayLogs = logs.filter((log) => log.log_date === day);
          const symptom = symptoms.find((item) => item.log_date === day);
          const score = symptomAverage(symptom);

          return (
            <Card key={day} style={styles.dayCard}>
              <View style={styles.dayTop}>
                <Text style={styles.dayTitle}>{formatShortDate(day)}</Text>
                <Text style={styles.dayMeta}>
                  {dayLogs.length} log{dayLogs.length === 1 ? "" : "s"}
                </Text>
              </View>

              <View style={styles.rowLine}>
                <Text style={styles.rowLabel}>Treatment activity</Text>
                <ComplianceBar percent={Math.min(100, dayLogs.length * 25)} height={10} />
              </View>

              <View style={styles.symptomRow}>
                <Text style={styles.rowLabel}>Symptoms</Text>
                <Text style={styles.symptomScore}>
                  {score === null ? "No survey" : `${score}/10`}
                </Text>
              </View>
            </Card>
          );
        })
      )}

      <Pressable style={styles.reportCard} onPress={() => router.push("/reports/doctor-report")}>
        <Ionicons name="document-text-outline" size={24} color={theme.colors.primary} />
        <View style={{ flex: 1 }}>
          <Text style={styles.reportTitle}>Doctor report</Text>
          <Text style={styles.reportText}>Generate a simple summary for your appointment.</Text>
        </View>
        <Ionicons name="chevron-forward" size={22} color={theme.colors.muted} />
      </Pressable>
    </Screen>
  );
}

function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 10 },
  loadingText: { color: theme.colors.textSoft, fontWeight: "700" },
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    justifyContent: "space-between",
    ...theme.shadow,
  },
  heroLabel: { color: "#eaf4ff", fontSize: 13, fontWeight: "800" },
  heroNumber: { color: "#fff", fontSize: 42, lineHeight: 48, fontWeight: "900" },
  heroText: { color: "#eaf4ff", fontSize: 13, fontWeight: "700" },
  heroDivider: { width: 1, backgroundColor: "rgba(255,255,255,0.25)" },
  quickRow: { flexDirection: "row", gap: theme.spacing.md, marginBottom: theme.spacing.md },
  metricCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  metricValue: { color: theme.colors.primary, fontSize: theme.typography.heading.fontSize, fontWeight: theme.typography.heading.fontWeight },
  metricLabel: { color: theme.colors.textSoft, fontSize: theme.typography.label.fontSize, fontWeight: theme.typography.label.fontWeight },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 20,
    fontWeight: "900",
    marginBottom: theme.spacing.sm,
  },
  dayCard: { marginBottom: theme.spacing.md, gap: 12 },
  dayTop: { flexDirection: "row", justifyContent: "space-between" },
  dayTitle: { color: theme.colors.text, fontSize: 17, fontWeight: "900" },
  dayMeta: { color: theme.colors.primary, fontWeight: "900" },
  rowLine: { gap: 8 },
  rowLabel: { color: theme.colors.textSoft, fontSize: 13, fontWeight: "800" },
  symptomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: theme.colors.surfaceSoft,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },
  symptomScore: { color: theme.colors.text, fontWeight: "900" },
  reportCard: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginTop: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  reportTitle: { color: theme.colors.primaryDark, fontSize: 17, fontWeight: "900" },
  reportText: {
    color: theme.colors.primaryDark,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
  },
});