import { useEffect, useState } from "react";
import { Alert, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

const SUPPORT_EMAIL = "ziyudevelopment@gmail.com";

type SupportMessage = {
  id: string;
  topic: string | null;
  type: string;
  user_message: string;
  admin_reply: string | null;
  user_reply: string | null;
};

export default function ReplyToSupportMessageScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [message, setMessage] = useState<SupportMessage | null>(null);
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadMessage() {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    const { data: row, error } = await supabase
      .from("support_messages")
      .select("*")
      .eq("id", id)
      .eq("user_id", data.user.id)
      .single();

    if (error) {
      Alert.alert("Could not load message", error.message);
      router.back();
      return;
    }

    setMessage(row as SupportMessage);
  }

  useEffect(() => {
    loadMessage();
  }, [id]);

  async function sendReply() {
    if (!reply.trim()) {
      Alert.alert("Reply needed", "Write a short reply first.");
      return;
    }

    setLoading(true);

    const { data } = await supabase.auth.getUser();

    if (!data.user || !message) {
      setLoading(false);
      router.replace("/auth/login");
      return;
    }

    const accountEmail = data.user.email || "No account email found";
    const existingReply = message.user_reply ? `${message.user_reply}\n\n` : "";
    const combinedReply = `${existingReply}${reply.trim()}`;

    const { error: updateError } = await supabase
      .from("support_messages")
      .update({
        user_reply: combinedReply,
        user_replied_at: new Date().toISOString(),
        status: "user_replied",
      })
      .eq("id", message.id)
      .eq("user_id", data.user.id);

    if (updateError) {
      setLoading(false);
      Alert.alert("Could not send reply", updateError.message);
      return;
    }

    const { error: emailError } = await supabase.functions.invoke("resend-email", {
      body: {
        to: SUPPORT_EMAIL,
        subject: `Re: EyeDry ${message.type}: ${message.topic || "Support Message"}`,
        replyTo: accountEmail,
        html: `
          <h2>EyeDry Message Chain</h2>
          <p><strong>Message ID:</strong> ${message.id}</p>
          <p><strong>Account Email:</strong> ${accountEmail}</p>
          <p><strong>User ID:</strong> ${data.user.id}</p>
          <p><strong>Topic:</strong> ${message.topic || "Not provided"}</p>
          <p><strong>Sent At:</strong> ${new Date().toLocaleString()}</p>

          <hr />

          <h3>Original user message</h3>
          <p>${message.user_message.replace(/\n/g, "<br />")}</p>

          <h3>EyeDry Team response</h3>
          <p>${(message.admin_reply || "No EyeDry Team response found").replace(/\n/g, "<br />")}</p>

          ${
            message.user_reply
              ? `<h3>Previous user follow-up</h3><p>${message.user_reply.replace(/\n/g, "<br />")}</p>`
              : ""
          }

          <h3>New user reply</h3>
          <p>${reply.trim().replace(/\n/g, "<br />")}</p>
        `,
      },
    });

    setLoading(false);

    if (emailError) {
      Alert.alert(
        "Reply saved",
        "Your reply was saved in the app, but the email notification failed."
      );
      router.back();
      return;
    }

    Alert.alert("Reply sent ✓", "Your reply was sent to the EyeDry Team.", [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <Screen>
      <Header
        eyebrow="Reply"
        title="Reply to EyeDry Team"
        subtitle="Send a follow-up about this support message."
      />

      <View style={styles.card}>
        <Text style={styles.label}>Original message</Text>
        <Text style={styles.body}>{message?.user_message || "Loading..."}</Text>

        <Text style={styles.teamLabel}>EyeDry Team replied</Text>
        <Text style={styles.replyBox}>{message?.admin_reply || "Loading..."}</Text>

        {message?.user_reply ? (
          <>
            <Text style={styles.label}>Previous follow-up</Text>
            <Text style={styles.body}>{message.user_reply}</Text>
          </>
        ) : null}

        <Text style={styles.label}>Your reply *</Text>
        <TextInput
          value={reply}
          onChangeText={setReply}
          placeholder="Write your follow-up..."
          placeholderTextColor={theme.colors.muted}
          multiline
          style={styles.textArea}
        />

        <PrimaryButton
          title={loading ? "Sending..." : "Send Reply"}
          onPress={sendReply}
          disabled={loading}
        />

        <View style={{ height: 12 }} />

        <SecondaryButton title="Cancel" onPress={() => router.back()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  label: {
    color: theme.colors.primary,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 8,
    marginBottom: 4,
  },
  teamLabel: {
    color: theme.colors.success,
    fontSize: 13,
    fontWeight: "900",
    marginTop: 14,
    marginBottom: 4,
  },
  body: { color: theme.colors.textSoft, fontSize: 15, lineHeight: 22, fontWeight: "600" },
  replyBox: {
    color: theme.colors.text,
    backgroundColor: theme.colors.successSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "700",
  },
  textArea: {
    minHeight: 140,
    color: theme.colors.text,
    fontSize: 16,
    lineHeight: 24,
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
});