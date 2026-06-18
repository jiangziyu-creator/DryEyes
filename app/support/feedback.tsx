import { useState } from "react";
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

const SUPPORT_EMAIL = "ziyudevelopment@gmail.com";

const categories = [
  "Feature request",
  "Design feedback",
  "Tracking improvement",
  "Education content",
  "Bug report",
  "Other",
];

export default function FeedbackScreen() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Feature request");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendFeedback() {
    if (!message.trim()) {
      Alert.alert("Required field missing", "Please complete all fields marked with *.");
      return;
    }

    setLoading(true);

    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      setLoading(false);
      router.replace("/auth/login");
      return;
    }

    const accountEmail = data.user.email || "No account email found";

    const { data: savedMessage, error: saveError } = await supabase
      .from("support_messages")
      .insert({
        user_id: data.user.id,
        account_email: accountEmail,
        reply_email: accountEmail,
        name: name.trim() || null,
        topic: category,
        type: "feedback",
        user_message: message.trim(),
        status: "open",
        user_seen_reply: false,
      })
      .select()
      .single();

    if (saveError) {
      setLoading(false);
      Alert.alert("Could not save feedback", saveError.message);
      return;
    }

    const { error: emailError } = await supabase.functions.invoke("resend-email", {
      body: {
        to: SUPPORT_EMAIL,
        subject: `EyeDry Feedback: ${category}`,
        replyTo: accountEmail,
        html: `
          <h2>EyeDry Feedback</h2>
          <p><strong>Message ID:</strong> ${savedMessage.id}</p>
          <p><strong>Name:</strong> ${name.trim() || "Not provided"}</p>
          <p><strong>Account Email:</strong> ${accountEmail}</p>
          <p><strong>User ID:</strong> ${data.user.id}</p>
          <p><strong>Category:</strong> ${category}</p>
          <p><strong>Sent At:</strong> ${new Date().toLocaleString()}</p>
          <hr />
          <p><strong>Feedback:</strong></p>
          <p>${message.trim().replace(/\n/g, "<br />")}</p>
        `,
      },
    });

    setLoading(false);

    if (emailError) {
      Alert.alert("Saved, but email failed", "The feedback was saved, but the email notification failed.");
      return;
    }

    Alert.alert("Thank you ✓", "Your feedback was sent.", [
      { text: "OK", onPress: () => router.back() },
    ]);
  }

  return (
    <Screen>
      <Header eyebrow="Feedback" title="Help Improve EyeDry" subtitle="Tell us what feels confusing, helpful, missing, or broken." />

      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Your name"
          placeholderTextColor={theme.colors.muted}
          style={styles.input}
        />

        <Text style={styles.label}>Feedback Type *</Text>
        <Pressable style={styles.dropdownButton} onPress={() => setDropdownOpen(!dropdownOpen)}>
          <Text style={styles.dropdownText}>{category}</Text>
          <Text style={styles.dropdownArrow}>{dropdownOpen ? "⌃" : "⌄"}</Text>
        </Pressable>

        {dropdownOpen && (
          <View style={styles.dropdown}>
            <ScrollView nestedScrollEnabled style={styles.dropdownScroll}>
              {categories.map((item) => (
                <Pressable
                  key={item}
                  style={styles.dropdownItem}
                  onPress={() => {
                    setCategory(item);
                    setDropdownOpen(false);
                  }}
                >
                  <Text style={[styles.dropdownItemText, item === category && styles.dropdownItemActive]}>
                    {item}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        )}

        <Text style={styles.label}>Feedback *</Text>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Tell us what could be improved"
          placeholderTextColor={theme.colors.muted}
          multiline
          style={styles.textArea}
        />

        <PrimaryButton title={loading ? "Sending..." : "Send Feedback"} onPress={sendFeedback} disabled={loading} />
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
    color: theme.colors.text,
    fontSize: 15,
    fontWeight: "900",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    minHeight: 52,
    color: theme.colors.text,
    fontSize: 16,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
  },
  dropdownButton: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dropdownText: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  dropdownArrow: {
    color: theme.colors.primary,
    fontSize: 22,
    fontWeight: "900",
  },
  dropdown: {
    maxHeight: 210,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    marginTop: 8,
    overflow: "hidden",
    backgroundColor: theme.colors.surface,
  },
  dropdownScroll: {
    maxHeight: 210,
  },
  dropdownItem: {
    minHeight: 48,
    justifyContent: "center",
    paddingHorizontal: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  dropdownItemText: {
    color: theme.colors.textSoft,
    fontSize: 16,
    fontWeight: "700",
  },
  dropdownItemActive: {
    color: theme.colors.primary,
    fontWeight: "900",
  },
  textArea: {
    minHeight: 150,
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