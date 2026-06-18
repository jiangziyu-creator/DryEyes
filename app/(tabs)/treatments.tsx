import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Card from "../../components/cards/Card";
import TreatmentCard from "../../components/cards/TreatmentCard";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import ComplianceBar from "../../components/progress/ComplianceBar";
import { theme } from "../../constants/theme";

export default function TreatmentsTab() {
  return (
    <Screen>
      <AppHeader
        title="Treatment Hub"
        subtitle="Your dry eye routine"
        rightIcon="add"
        onRightPress={() => router.push("/treatments/add" as never)}
      />

      <Card style={styles.summary}>
        <View style={styles.summaryTop}>
          <View style={styles.summaryText}>
            <Text style={styles.title}>Active plans</Text>
            <Text style={styles.muted}>
              Simple reminders for your care routine
            </Text>
          </View>

          <View style={styles.countBubble}>
            <Text style={styles.count}>3</Text>
          </View>
        </View>

        <ComplianceBar percent={65} label="Today complete" />
      </Card>

      <Text style={styles.sectionTitle}>Active</Text>

      <TreatmentCard
        name="Artificial Tears"
        type="Drops"
        time="4x daily"
        progress={50}
        onPress={() => router.push("/treatments/sample" as never)}
        onLog={() => {}}
      />

      <TreatmentCard
        name="Night Gel"
        type="Gel"
        time="Bedtime"
        progress={0}
        onPress={() => router.push("/treatments/sample" as never)}
        onLog={() => {}}
      />

      <TreatmentCard
        name="Warm Compress"
        type="Heat mask"
        time="Evening"
        progress={100}
        completed
        onPress={() => router.push("/treatments/sample" as never)}
        onLog={() => {}}
      />

      <Pressable
        style={styles.addCard}
        onPress={() => router.push("/treatments/add" as never)}
      >
        <Ionicons name="add-circle" size={24} color={theme.colors.primary} />
        <Text style={styles.addText}>Add treatment</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  summary: {
    marginBottom: 18,
  },
  summaryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
    alignItems: "center",
  },
  summaryText: {
    flex: 1,
    paddingRight: 12,
  },
  title: {
    ...theme.typography.subheading,
  },
  muted: {
    ...theme.typography.small,
    marginTop: 3,
  },
  countBubble: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  count: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: "900",
  },
  sectionTitle: {
    ...theme.typography.subheading,
    marginBottom: 10,
  },
  addCard: {
    backgroundColor: theme.colors.surfaceBlue,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 8,
  },
  addText: {
    color: theme.colors.primary,
    fontWeight: "900",
  },
});