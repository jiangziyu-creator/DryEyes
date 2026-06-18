import { router } from "expo-router";
import React from "react";
import { Alert, StyleSheet, Text } from "react-native";
import PrimaryButton from "../../components/buttons/PrimaryButton";
import SecondaryButton from "../../components/buttons/SecondaryButton";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function DeleteAccountScreen() {
  function confirmDelete() {
    Alert.alert(
      "Delete account?",
      "This is a placeholder. Real account deletion should remove Supabase auth and user data safely.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Continue", style: "destructive" },
      ]
    );
  }

  return (
    <Screen>
      <AppHeader title="Delete Account" subtitle="Account safety" back />

      <Card>
        <Text style={styles.title}>Before deleting</Text>
        <Text style={styles.body}>
          Deleting your account will eventually remove your treatment logs, symptom history, and profile data. This screen is currently a safe placeholder.
        </Text>
      </Card>

      <PrimaryButton title="Keep My Account" onPress={() => router.back()} style={styles.button} />
      <SecondaryButton title="Request Account Deletion" onPress={confirmDelete} style={styles.delete} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...theme.typography.subheading, marginBottom: 8 },
  body: { ...theme.typography.small },
  button: { marginTop: 16 },
  delete: { marginTop: 10 },
});