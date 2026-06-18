import React from "react";
import { StyleSheet, Text } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function TermsScreen() {
  return (
    <Screen>
      <AppHeader title="Terms of Use" subtitle="Using Eye Dry" back />

      <Card>
        <Text style={styles.title}>Terms summary</Text>
        <Text style={styles.body}>
          By using Eye Dry, you agree to use it as a tracking and education tool only. You are responsible for following your doctor’s instructions and seeking professional care when needed.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { ...theme.typography.subheading, marginBottom: 8 },
  body: { ...theme.typography.body },
});