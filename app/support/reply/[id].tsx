import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput } from "react-native";
import PrimaryButton from "../../../components/buttons/PrimaryButton";
import Card from "../../../components/cards/Card";
import AppHeader from "../../../components/layout/AppHeader";
import Screen from "../../../components/layout/Screen";
import { theme } from "../../../constants/theme";

export default function ReplyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [reply, setReply] = useState("");

  function sendReply() {
    if (!reply.trim()) {
      Alert.alert("Reply required", "Write a reply before sending.");
      return;
    }

    Alert.alert("Reply saved", `Reply saved to thread ${id ?? ""}.`);
    router.replace("/support/messages");
  }

  return (
    <Screen>
      <AppHeader title="Reply" subtitle="Support thread" back />

      <Card style={styles.card}>
        <Text style={styles.team}>Eye Dry Team replied</Text>
        <Text style={styles.body}>
          Thanks for your message. Please reply here with any extra details.
        </Text>
      </Card>

      <Card>
        <Text style={styles.label}>Your reply *</Text>
        <TextInput
          value={reply}
          onChangeText={setReply}
          placeholder="Type your reply..."
          placeholderTextColor={theme.colors.muted}
          multiline
          style={styles.input}
        />
      </Card>

      <PrimaryButton title="Send Reply" icon="send" onPress={sendReply} style={styles.button} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 14 },
  team: {
    color: theme.colors.primary,
    fontWeight: "900",
    marginBottom: 8,
  },
  body: { ...theme.typography.small },
  label: { ...theme.typography.label, marginBottom: 8 },
  input: {
    minHeight: 130,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surfaceSoft,
    padding: 14,
    color: theme.colors.text,
    textAlignVertical: "top",
  },
  button: { marginTop: 16 },
});