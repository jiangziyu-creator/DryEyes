import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";

export default function MessagesScreen() {
  return (
    <Screen>
      <AppHeader title="Messages" subtitle="Eye Dry support" back />

      <Pressable onPress={() => router.push("/support/reply/sample")}>
        <Card>
          <Text style={styles.from}>Eye Dry Team replied</Text>
          <Text style={styles.title}>Thanks for reaching out</Text>
          <Text style={styles.body}>
            We received your message. Tap to view the thread and reply.
          </Text>
        </Card>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  from: {
    color: theme.colors.primary,
    fontWeight: "900",
    marginBottom: 6,
  },
  title: {
    ...theme.typography.subheading,
    marginBottom: 6,
  },
  body: {
    ...theme.typography.small,
  },
});