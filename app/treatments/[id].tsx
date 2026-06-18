import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import SecondaryButton from "../../components/buttons/SecondaryButton";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import ComplianceBar from "../../components/progress/ComplianceBar";
import ProgressRing from "../../components/progress/ProgressRing";
import { theme } from "../../constants/theme";

export default function TreatmentDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <AppHeader title="Treatment Details" subtitle="Routine overview" back />

      <Card style={styles.hero}>
        <ProgressRing percent={85} label="Complete" />
        <Text style={styles.name}>Artificial Tears</Text>
        <Text style={styles.meta}>Drops • 4x daily</Text>
        <Text style={styles.note}>
          Track your treatment routine. Eye Dry does not recommend or prescribe treatments.
        </Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Daily schedule</Text>
        {["Morning", "Afternoon", "Evening", "Bedtime"].map((time, index) => (
          <View key={time} style={styles.scheduleRow}>
            <Text style={styles.scheduleText}>{time}</Text>
            <Text style={styles.scheduleStatus}>{index < 2 ? "Logged" : "Pending"}</Text>
          </View>
        ))}
      </Card>

      <Card style={styles.card}>
        <Text style={styles.sectionTitle}>Recent compliance</Text>
        <ComplianceBar percent={72} label="Last 7 days" />
      </Card>

      <PrimaryButton title="Log Treatment" icon="water" onPress={() => router.back()} />
      <SecondaryButton
        title="Edit Treatment"
        icon="create-outline"
        onPress={() => router.push(`/treatments/edit/${id ?? "sample"}`)}
        style={styles.secondary}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    alignItems: "center",
    marginBottom: 14,
  },
  name: {
    ...theme.typography.heading,
    marginTop: 14,
    textAlign: "center",
  },
  meta: {
    ...theme.typography.small,
    color: theme.colors.primary,
    fontWeight: "800",
    marginTop: 3,
  },
  note: {
    ...theme.typography.small,
    textAlign: "center",
    marginTop: 10,
  },
  card: {
    marginBottom: 14,
  },
  sectionTitle: {
    ...theme.typography.subheading,
    marginBottom: 12,
  },
  scheduleRow: {
    backgroundColor: theme.colors.surfaceSoft,
    borderRadius: theme.radius.lg,
    padding: 13,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  scheduleText: {
    fontWeight: "800",
    color: theme.colors.text,
  },
  scheduleStatus: {
    fontWeight: "900",
    color: theme.colors.primary,
  },
  secondary: {
    marginTop: 10,
  },
});