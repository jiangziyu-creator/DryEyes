import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import Card from "../../components/cards/Card";
import EmptyState from "../../components/layout/EmptyState";
import AppHeader from "../../components/layout/AppHeader";
import AppHero from "../../components/layout/AppHero";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function HomeScreen() {
  return (
    <Screen>
      <AppHeader title="Eye Dry" subtitle="Today’s care plan" />

      <AppHero
        eyebrow="Daily routine"
        title="Your care plan starts here"
        body="Add your treatments, then Eye Dry will show what is due today. Eye Dry is for education and tracking only."
      />

      <EmptyState
        icon="medical-outline"
        title="No treatments added yet"
        message="Add your first drop, gel, warm compress, lid wipe, sleep mask, or other routine item."
        buttonTitle="Add Treatment"
        onPress={() => router.push("/treatments/add" as never)}
      />

      <Card style={styles.card}>
        <Text style={styles.title}>Today’s progress</Text>
        <Text style={styles.body}>
          Your progress, streak, and symptom trends will appear after you start logging treatments.
        </Text>
      </Card>

      <PrimaryButton
        title="Start Symptom Check"
        icon="pulse-outline"
        onPress={() => router.push("/symptoms/survey" as never)}
        style={styles.button}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 16,
  },
  title: {
    ...theme.typography.subheading,
    marginBottom: 6,
  },
  body: {
    ...theme.typography.small,
  },
  button: {
    marginTop: 16,
  },
});