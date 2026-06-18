import React from "react";
import { StyleSheet, Text } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import ComplianceBar from "../../components/progress/ComplianceBar";
import SymptomChart from "../../components/progress/SymptomChart";
import { theme } from "../../constants/theme";

export default function DoctorReportScreen() {
  return (
    <Screen>
      <AppHeader title="Doctor Report" subtitle="Shareable visit summary" back />

      <Card style={styles.card}>
        <Text style={styles.title}>Important note</Text>
        <Text style={styles.muted}>
          Eye Dry is for education and tracking only. It does not provide medical advice, diagnosis, or treatment.
        </Text>
      </Card>

      <Card style={styles.card}>
        <Text style={styles.title}>Treatment compliance</Text>
        <ComplianceBar percent={82} label="Last 7 days" />
      </Card>

      <SymptomChart title="Symptoms" data={[5, 4, 4, 6, 3, 3, 2]} />

      <Card style={styles.card}>
        <Text style={styles.title}>Summary</Text>
        <Text style={styles.muted}>
          User logged treatment activity on 6 of the last 7 days. Symptoms were highest mid-week and improved near the end of the week.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 16,
  },
  title: {
    ...theme.typography.subheading,
    marginBottom: 8,
  },
  muted: {
    ...theme.typography.small,
  },
});