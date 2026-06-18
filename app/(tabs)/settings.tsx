import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import Card from "../../components/cards/Card";
import AppHeader from "../../components/layout/AppHeader";
import Screen from "../../components/layout/Screen";
import { theme } from "../../constants/theme";
import { supabase } from "../../lib/supabase";

export default function SettingsTab() {
  async function logout() {
    const { error } = await supabase.auth.signOut();
    if (error) {
      Alert.alert("Logout failed", error.message);
      return;
    }
    router.replace("/auth/login" as never);
  }

  return (
    <Screen>
      <AppHeader title="Profile" subtitle="Settings and safety" />

      <Card style={styles.profile}>
        <View style={styles.avatar}>
          <Ionicons name="water" size={30} color={theme.colors.primary} />
        </View>
        <Text style={styles.name}>Eye Dry</Text>
        <Text style={styles.muted}>Education and tracking only</Text>
      </Card>

      <Text style={styles.section}>Support</Text>
      <SettingRow icon="chatbubble-ellipses-outline" title="Messages" onPress={() => router.push("/support/messages" as never)} />
      <SettingRow icon="mail-outline" title="Contact Support" onPress={() => router.push("/support/contact" as never)} />
      <SettingRow icon="sparkles-outline" title="Send Feedback" onPress={() => router.push("/support/feedback" as never)} />

      <Text style={styles.section}>Legal</Text>
      <SettingRow icon="document-text-outline" title="Medical Disclaimer" onPress={() => router.push("/legal/disclaimer" as never)} />
      <SettingRow icon="shield-checkmark-outline" title="Privacy Policy" onPress={() => router.push("/legal/privacy" as never)} />
      <SettingRow icon="reader-outline" title="Terms of Use" onPress={() => router.push("/legal/terms" as never)} />

      <Text style={styles.section}>Account</Text>
      <SettingRow icon="card-outline" title="Premium" onPress={() => router.push("/premium/paywall" as never)} />
      <SettingRow icon="trash-outline" title="Delete Account" danger onPress={() => router.push("/account/delete" as never)} />
      <SettingRow icon="log-out-outline" title="Log Out" danger onPress={logout} />
    </Screen>
  );
}

function SettingRow({
  icon,
  title,
  onPress,
  danger = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.rowLeft}>
        <View style={[styles.rowIcon, danger && styles.rowIconDanger]}>
          <Ionicons name={icon} size={19} color={danger ? theme.colors.danger : theme.colors.primary} />
        </View>
        <Text style={[styles.rowText, danger && { color: theme.colors.danger }]}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={theme.colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  profile: {
    alignItems: "center",
    marginBottom: 18,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  name: {
    ...theme.typography.heading,
  },
  muted: {
    ...theme.typography.small,
    marginTop: 3,
    textAlign: "center",
  },
  section: {
    ...theme.typography.tiny,
    color: theme.colors.primary,
    marginTop: 12,
    marginBottom: 8,
  },
  row: {
    minHeight: 58,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: 14,
    marginBottom: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 13,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconDanger: {
    backgroundColor: theme.colors.dangerSoft,
  },
  rowText: {
    color: theme.colors.text,
    fontWeight: "800",
    fontSize: 15,
  },
});