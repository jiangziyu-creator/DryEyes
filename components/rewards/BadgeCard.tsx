import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { theme } from "@/constants/theme";

type Props = {
  title: string;
  description: string;
  emoji?: string;
  unlocked?: boolean;
};

export default function BadgeCard({
  title,
  description,
  emoji = "🏆",
  unlocked = false,
}: Props) {
  return (
    <View style={[styles.card, unlocked && styles.unlockedCard]}>
      <View style={[styles.iconCircle, unlocked && styles.unlockedIcon]}>
        {unlocked ? (
          <Text style={styles.emoji}>{emoji}</Text>
        ) : (
          <Ionicons name="lock-closed-outline" size={24} color={theme.colors.textSoft} />
        )}
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {unlocked ? (
        <Ionicons name="checkmark-circle" size={24} color={theme.colors.success} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    opacity: 0.72,
  },
  unlockedCard: {
    opacity: 1,
    borderColor: theme.colors.success,
    ...theme.shadow,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  unlockedIcon: {
    backgroundColor: theme.colors.successSoft,
  },
  emoji: {
    fontSize: 24,
  },
  title: {
    color: theme.colors.text,
    fontSize: 16,
    fontWeight: "900",
  },
  description: {
    color: theme.colors.textSoft,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
    fontWeight: "600",
  },
});