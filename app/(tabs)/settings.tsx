import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Screen from "@/components/layout/Screen";
import Header from "@/components/layout/Header";
import Card from "@/components/cards/Card";
import PrimaryButton from "@/components/buttons/PrimaryButton";
import SecondaryButton from "@/components/buttons/SecondaryButton";
import { theme } from "@/constants/theme";
import { supabase } from "@/lib/supabase";

export default function SettingsScreen() {
  async function handleSignOut() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      Alert.alert("Could not sign out", error.message);
      return;
    }

    router.replace("/auth/login");
  }

  return (
    <Screen>
      <Header
        eyebrow="Settings"
        title="EyeDry settings"
        subtitle="Manage premium, reports, safety info, and your account."
      />

      <View style={styles.hero}>
        <View style={styles.heroIcon}>
          <Ionicons name="settings-outline" size={32} color="#fff" />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.heroTitle}>Simple care tracking</Text>
          <Text style={styles.heroText}>
            EyeDry keeps your routine clear without trying to diagnose or prescribe.
          </Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Care tools</Text>

      <SettingsRow
        icon="document-text-outline"
        title="Doctor report"
        subtitle="View your recent treatment and symptom summary"
        onPress={() => router.push("/reports/doctor-report")}
      />

      <SettingsRow
        icon="shield-checkmark-outline"
        title="Medical disclaimer"
        subtitle="Review EyeDry safety and tracking-only language"
        onPress={() => router.push("/onboarding/disclaimer")}
      />

      <Text style={styles.sectionTitle}>Premium</Text>

      <Card style={styles.premiumCard}>
        <View style={styles.premiumIcon}>
          <Ionicons name="sparkles-outline" size={24} color={theme.colors.primary} />
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.premiumTitle}>EyeDry Premium</Text>
          <Text style={styles.premiumText}>
            Longer history, reports, guided sessions, and no ads.
          </Text>
        </View>

        <PrimaryButton title="View" onPress={() => router.push("/premium/paywall")} />
      </Card>

      <Text style={styles.sectionTitle}>App shortcuts</Text>

      <SettingsRow
        icon="water-outline"
        title="Treatments"
        subtitle="Manage drops, gel, compresses, wipes, and masks"
        onPress={() => router.push("/(tabs)/treatments")}
      />

      <SettingsRow
        icon="stats-chart-outline"
        title="Progress"
        subtitle="See your 7 day tracking picture"
        onPress={() => router.push("/(tabs)/progress")}
      />

      <SettingsRow
        icon="book-outline"
        title="Education"
        subtitle="Read short dry eye learning cards"
        onPress={() => router.push("/(tabs)/education")}
      />

      <View style={styles.warningBox}>
        <Ionicons name="medical-outline" size={20} color={theme.colors.danger} />
        <Text style={styles.warningText}>
          EyeDry does not provide medical advice, diagnosis, or treatment. Talk to your
          eye doctor or optometrist about symptoms or treatment changes.
        </Text>
      </View>

      <SecondaryButton title="Sign Out" onPress={handleSignOut} />
    </Screen>
  );
}

function SettingsRow({
  icon,
  title,
  subtitle,
  onPress,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
  onPress: () => void;
}) {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={22} color={theme.colors.primary} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>{title}</Text>
        <Text style={styles.rowSubtitle}>{subtitle}</Text>
      </View>

      <Ionicons name="chevron-forward" size={21} color={theme.colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    ...theme.shadow,
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "rgba(255,255,255,0.18)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
  },
  heroText: {
    color: "#eaf4ff",
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "700",
    marginTop: 3,
  },
  sectionTitle: {
    color: theme.colors.text,
    fontSize: 19,
    fontWeight: "900",
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  row: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    ...theme.shadow,
  },
  rowIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
  },
  rowSubtitle: {
    color: theme.colors.textSoft,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
    marginTop: 2,
  },
  premiumCard: {
    marginBottom: theme.spacing.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  premiumIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  premiumTitle: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
  },
  premiumText: {
    color: theme.colors.textSoft,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
    marginTop: 2,
  },
  warningBox: {
    backgroundColor: theme.colors.dangerSoft,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginVertical: theme.spacing.lg,
    flexDirection: "row",
    gap: 10,
  },
  warningText: {
    flex: 1,
    color: theme.colors.danger,
    fontSize: 13,
    lineHeight: 19,
    fontWeight: "700",
  },
});