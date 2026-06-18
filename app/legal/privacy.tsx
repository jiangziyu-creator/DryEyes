import React from "react";
import { StyleSheet, Text } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function PrivacyScreen() {
  return (
    <Screen>
      <AppHeader title="Privacy Policy" subtitle="Your data" back />

      <Card>
        <Text style={styles.title}>Privacy summary</Text>
        <Text style={styles.body}>
          Eye Dry stores routine tracking information such as treatments, logs, and symptom entries so you can view your progress. Do not enter emergency medical information. Full privacy policy text can be added before launch.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...theme.typography.subheading, marginBottom: 8 },
  body: { ...theme.typography.body },
});