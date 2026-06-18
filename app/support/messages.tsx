import { useCallback, useEffect, useRef, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

type SupportMessage = {
  id: string;
  type: string;
  topic: string | null;
  user_message: string;
  user_reply: string | null;
  user_replied_at: string | null;
  admin_reply: string | null;
  admin_replied_at: string | null;
  status: string;
  user_seen_reply: boolean;
  created_at: string;
};

export default function SupportMessagesScreen() {
  const [messages, setMessages] = useState<SupportMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const notifiedOnce = useRef(false);
  const seenTimers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  async function markSeen(messageId: string) {
    await supabase
      .from("support_messages")
      .update({ user_seen_reply: true })
      .eq("id", messageId);

    await supabase
      .from("in_app_notifications")
      .update({ seen: true })
      .eq("related_message_id", messageId);

    setMessages((current) =>
      current.map((item) =>
        item.id === messageId ? { ...item, user_seen_reply: true } : item
      )
    );
  }

  async function loadMessages(showFirstOpenAlert = false) {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      router.replace("/auth/login");
      return;
    }

    const { data: rows, error } = await supabase
      .from("support_messages")
      .select("*")
      .eq("user_id", data.user.id)
      .order("created_at", { ascending: false });

    if (error) {
      Alert.alert("Could not load messages", error.message);
      setLoading(false);
      return;
    }

    const result = (rows || []) as SupportMessage[];
    setMessages(result);
    setLoading(false);

    const unreadReply = result.find((m) => m.admin_reply && !m.user_seen_reply);

    if (showFirstOpenAlert && unreadReply && !notifiedOnce.current) {
      notifiedOnce.current = true;

      Alert.alert(
        "EyeDry Team replied",
        unreadReply.topic
          ? `You have a new reply about ${unreadReply.topic}.`
          : "You have a new reply from the EyeDry Team."
      );
    }

    result.forEach((item) => {
      if (item.admin_reply && !item.user_seen_reply && !seenTimers.current[item.id]) {
        seenTimers.current[item.id] = setTimeout(() => {
          markSeen(item.id);
          delete seenTimers.current[item.id];
        }, 3000);
      }
    });
  }

  useEffect(() => {
    loadMessages(true);

    return () => {
      Object.values(seenTimers.current).forEach(clearTimeout);
    };
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadMessages(false);
    }, [])
  );

  return (
    <Screen>
      <Header
        eyebrow="Support"
        title="Messages"
        subtitle="Replies from the EyeDry Team will appear here."
      />

      {loading ? (
        <View style={styles.card}>
          <Text style={styles.body}>Loading messages...</Text>
        </View>
      ) : messages.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.title}>No messages yet</Text>
          <Text style={styles.body}>
            Send support requests or feedback, and replies will show here.
          </Text>
        </View>
      ) : (
        messages.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.row}>
              <Text style={styles.pill}>{item.type}</Text>
              {item.admin_reply && !item.user_seen_reply ? (
                <Text style={styles.newPill}>New Reply</Text>
              ) : null}
            </View>

            <Text style={styles.title}>{item.topic || "Message"}</Text>

            <Text style={styles.label}>You wrote</Text>
            <Text style={styles.body}>{item.user_message}</Text>

            {item.admin_reply ? (
              <>
                <Text style={styles.teamLabel}>EyeDry Team replied</Text>
                <Text style={styles.reply}>{item.admin_reply}</Text>

                {item.user_reply ? (
                  <>
                    <Text style={styles.label}>Your follow-up</Text>
                    <Text style={styles.body}>{item.user_reply}</Text>
                  </>
                ) : null}

                <Pressable
                  style={styles.secondaryButton}
                  onPress={() => router.push(`/support/reply/${item.id}`)}
                >
                  <Text style={styles.secondaryButtonText}>Reply to this message</Text>
                </Pressable>
              </>
            ) : (
              <Text style={styles.pending}>No reply yet</Text>
            )}
          </View>
        ))
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  row: { flexDirection: "row", gap: 8, marginBottom: 10 },
  pill: {
    backgroundColor: theme.colors.primarySoft,
    color: theme.colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
    textTransform: "capitalize",
  },
  newPill: {
    backgroundColor: theme.colors.successSoft,
    color: theme.colors.success,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: theme.radius.pill,
    fontSize: 12,
    fontWeight: "900",
    overflow: "hidden",
  },
  title: { color: theme.colors.text, fontSize: 18, fontWeight: "900", marginBottom: 10 },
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
    marginTop: 12,
    marginBottom: 4,
  },
  body: { color: theme.colors.textSoft, fontSize: 15, lineHeight: 22, fontWeight: "600" },
  reply: {
    color: theme.colors.text,
    backgroundColor: theme.colors.successSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: "700",
  },
  pending: { color: theme.colors.muted, marginTop: 12, fontSize: 14, fontWeight: "800" },
  secondaryButton: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  secondaryButtonText: { color: theme.colors.text, fontWeight: "900", fontSize: 15 },
});