import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";
import PrimaryButton from "../buttons/PrimaryButton";

type EmptyStateProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message?: string;
  buttonTitle?: string;
  onPress?: () => void;
};

export function EmptyState({
  icon = "water-outline",
  title,
  message,
  buttonTitle,
  onPress,
}: EmptyStateProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={30} color={theme.colors.primary} />
      </View>
      <Text style={styles.title}>{title}</Text>
      {!!message && <Text style={styles.message}>{message}</Text>}
      {!!buttonTitle && !!onPress && (
        <PrimaryButton title={buttonTitle} onPress={onPress} style={styles.button} />
      )}
    </View>
  );
}

export default EmptyState;

const styles = StyleSheet.create({
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  iconWrap: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  title: {
    ...theme.typography.subheading,
    textAlign: "center",
  },
  message: {
    ...theme.typography.small,
    textAlign: "center",
    marginTop: 6,
  },
  button: {
    marginTop: 16,
    alignSelf: "stretch",
  },
});