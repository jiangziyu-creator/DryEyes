import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Pressable, StyleSheet, Text, ViewStyle } from "react-native";
import { theme } from "../../constants/theme";

type SecondaryButtonProps = {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  style?: ViewStyle | ViewStyle[];
};

export default function SecondaryButton({
  title,
  onPress,
  disabled = false,
  icon,
  style,
}: SecondaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {!!icon && <Ionicons name={icon} size={17} color={theme.colors.primary} />}
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

export { SecondaryButton };

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    paddingHorizontal: 18,
  },
  pressed: {
    opacity: 0.82,
  },
  disabled: {
    opacity: 0.45,
  },
  text: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: "900",
  },
});