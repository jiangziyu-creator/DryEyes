import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Card from "../../components/cards/Card";
import MetricCard from "../../components/cards/MetricCard";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import ComplianceBar from "../../components/progress/ComplianceBar";
import SymptomChart from "../../components/progress/SymptomChart";
import { theme } from "../../constants/theme";

export default function ProgressTab() {
  return (
    <Screen>
      <AppHeader title="Progress" subtitle="Routine and symptom trends" />

      <View style={styles.metrics}>
        <MetricCard
          label="Routine"
          value="—"
          helper="Add logs to calculate"
          icon="checkmark-circle-outline"
        />
        <MetricCard
          label="Streak"
          value="—"
          helper="Starts after logging"
          icon="flame-outline"
        />
      </View>

      <Card style={styles.card}>
        <Text style={styles.title}>Compliance</Text>
        <ComplianceBar percent={0} label="Last 7 days" />
      </Card>

      <SymptomChart title="Symptoms" data={[]} />

      <Card style={styles.insight}>
        <Text style={styles.insightTitle}>Your trends will appear here</Text>
        <Text style={styles.insightText}>
          After you log treatments and symptoms, Eye Dry will show progress
          patterns you can review before an eye doctor visit.
        </Text>
      </Card>

      <PrimaryButton
        title="Open Doctor Report"
        icon="document-text-outline"
        onPress={() => router.push("/reports/doctor-report" as never)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  metrics: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
  },
  title: {
    ...theme.typography.subheading,
    marginBottom: 12,
  },
  insight: {
    backgroundColor: theme.colors.surfaceBlue,
  },
  insightTitle: {
    ...theme.typography.subheading,
    marginBottom: 8,
  },
  insightText: {
    ...theme.typography.small,
  },
});