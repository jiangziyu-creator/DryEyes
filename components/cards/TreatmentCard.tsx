import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type TreatmentCardProps = {
  id?: string;
  name: string;
  type?: string;
  frequency?: string;
  notes?: string | null;
  loggedToday?: boolean;
  onPress?: () => void;
  onLog?: () => void;
};

function iconForType(type?: string) {
  const value = (type || "").toLowerCase();

  if (value.includes("gel")) return "eyedrop-outline";
  if (value.includes("compress")) return "thermometer-outline";
  if (value.includes("wipe")) return "sparkles-outline";
  if (value.includes("mask")) return "moon-outline";
  return "water-outline";
}

export default function TreatmentCard({
  name,
  type,
  frequency,
  notes,
  loggedToday = false,
  onPress,
  onLog,
}: TreatmentCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <View style={styles.topRow}>
        <View style={[styles.iconCircle, loggedToday && styles.iconCircleDone]}>
          <Ionicons
            name={iconForType(type) as any}
            size={24}
            color={loggedToday ? theme.colors.success : theme.colors.primary}
          />
        </View>

        <View style={styles.main}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.meta}>
            {type || "Treatment"} {frequency ? `• ${frequency}` : ""}
          </Text>
          {!!notes && <Text style={styles.notes}>{notes}</Text>}
        </View>

        <View style={[styles.statusPill, loggedToday && styles.statusPillDone]}>
          <Text style={[styles.statusText, loggedToday && styles.statusTextDone]}>
            {loggedToday ? "Done" : "Due"}
          </Text>
        </View>
      </View>

      <Pressable
        onPress={onLog}
        disabled={loggedToday}
        style={[styles.logButton, loggedToday && styles.logButtonDone]}
      >
        <Ionicons
          name={loggedToday ? "checkmark-circle" : "add-circle-outline"}
          size={19}
          color={loggedToday ? theme.colors.success : "#ffffff"}
        />
        <Text style={[styles.logButtonText, loggedToday && styles.logButtonTextDone]}>
          {loggedToday ? "Logged today" : "Log now"}
        </Text>
      </Pressable>
    </Pressable>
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
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCircleDone: {
    backgroundColor: theme.colors.successSoft,
  },
  main: {
    flex: 1,
  },
  name: {
    color: theme.colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 4,
  },
  meta: {
    color: theme.colors.textSoft,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
  notes: {
    color: theme.colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
  statusPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
  },
  statusPillDone: {
    backgroundColor: theme.colors.successSoft,
  },
  statusText: {
    color: theme.colors.primary,
    fontWeight: "900",
    fontSize: 12,
  },
  statusTextDone: {
    color: theme.colors.success,
  },
  logButton: {
    minHeight: 50,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    flexDirection: "row",
    gap: 8,
  },
  logButtonDone: {
    backgroundColor: theme.colors.successSoft,
    borderWidth: 1,
    borderColor: "#bdebdc",
  },
  logButtonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
  },
  logButtonTextDone: {
    color: theme.colors.success,
  },
});