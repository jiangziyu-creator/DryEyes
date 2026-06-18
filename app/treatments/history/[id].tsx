import { useLocalSearchParams } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Card from "../../../components/cards/Card";
import AppHeader from "../../../components/layout/AppHeader";
import Screen from "../../../components/layout/Screen";
import { theme } from "../../../constants/theme";

export default function TreatmentHistoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <AppHeader title="Treatment History" subtitle="Recent logs" back />

      <Card style={styles.card}>
        <Text style={styles.title}>Treatment ID</Text>
        <Text style={styles.body}>{id ?? "sample"}</Text>
      </Card>

      {["Today", "Yesterday", "2 days ago", "3 days ago"].map((day, index) => (
        <Card key={day} style={styles.log}>
          <View style={styles.row}>
            <Text style={styles.day}>{day}</Text>
            <Text style={styles.status}>{index < 2 ? "Logged" : "Missed"}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 14 },
  log: { marginBottom: 10 },
  title: { ...theme.typography.subheading, marginBottom: 6 },
  body: { ...theme.typography.small },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  day: {
    color: theme.colors.text,
    fontWeight: "800",
  },
  status: {
    color: theme.colors.primary,
    fontWeight: "900",
  },
});