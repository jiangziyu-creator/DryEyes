import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { getLogsSince } from "@/services/logService";
import { getSymptomsSince } from "@/services/symptomService";
import { getTreatments } from "@/services/treatmentService";import { makeDoctorReport } from "@/services/reportService";import { daysAgo } from "@/utils/dates";
import { colors } from "@/constants/colors";

export default function DoctorReportScreen() {
  const [loading, setLoading] = useState(true);
  const [treatments, setTreatments] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [symptoms, setSymptoms] = useState<any[]>([]);

  useEffect(() => {
    async function load() {
      try {
        const since = daysAgo(30);

        const [treatmentData, logData, symptomData] = await Promise.all([
          getTreatments(),
          getLogsSince(since),
          getSymptomsSince(since),
        ]);

        setTreatments(treatmentData);
        setLogs(logData);
        setSymptoms(symptomData);
      } catch (error: any) {
        Alert.alert("Could not load report", error.message ?? "Try again.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  const report = makeDoctorReport(treatments, logs, symptoms);

  const averageSymptom =
    symptoms.length === 0
      ? null
      : Math.round(
          symptoms.reduce((total, symptom) => {
            const avg =
              (Number(symptom.dryness ?? 0) +
                Number(symptom.burning ?? 0) +
                Number(symptom.redness ?? 0) +
                Number(symptom.light_sensitivity ?? 0) +
                Number(symptom.blurry_vision ?? 0)) /
              5;

            return total + avg;
          }, 0) / symptoms.length
        );

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Doctor report</Text>
      <Text style={styles.subtitle}>Last 30 days summary</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Treatment plan tracked</Text>

        {treatments.length === 0 ? (
          <Text style={styles.muted}>No treatments added yet.</Text>
        ) : (
          treatments.map((treatment) => (
            <Text key={treatment.id} style={styles.item}>
              • {treatment.name ?? "Treatment"} —{" "}
              {(treatment.type ?? "treatment").replace("_", " ")}
            </Text>
          ))
        )}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Treatment logs</Text>
        <Text style={styles.bigNumber}>{logs.length}</Text>
        <Text style={styles.muted}>Total treatments logged in the last 30 days.</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Analytics summary</Text>
        <Text style={styles.bigNumber}>{report.compliance}%</Text>
        <Text style={styles.muted}>Overall compliance calculated from treatments and logs.</Text>
        {report.latestSymptom ? (
          <Text style={styles.muted}>
            Latest symptom entry: {report.latestSymptom.dryness ?? "N/A"}/10 dryness
          </Text>
        ) : null}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Symptoms</Text>
        <Text style={styles.bigNumber}>
          {averageSymptom === null ? "N/A" : `${averageSymptom}/10`}
        </Text>
        <Text style={styles.muted}>Average symptom score from completed surveys.</Text>
      </View>

      <View style={styles.disclaimerCard}>
        <Text style={styles.disclaimer}>
          EyeDry is for education and tracking only. It does not provide medical advice,
          diagnosis, or treatment. Talk to your eye doctor or optometrist.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 20, gap: 16 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 30, fontWeight: "900", color: colors.text },
  subtitle: { color: colors.muted },
  card: {
    backgroundColor: colors.card,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  cardTitle: { fontSize: 18, fontWeight: "800", color: colors.text },
  item: { color: colors.text, lineHeight: 22, textTransform: "capitalize" },
  bigNumber: { fontSize: 34, fontWeight: "900", color: colors.primary },
  muted: { color: colors.muted, lineHeight: 21 },
  disclaimerCard: {
    backgroundColor: colors.warningSoft,
    borderRadius: 18,
    padding: 16,
  },
  disclaimer: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
  },
});