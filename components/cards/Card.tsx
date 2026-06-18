import React from "react";
import { StyleSheet, ViewStyle, View, Pressable, PressableProps } from "react-native";
import { theme } from "@/constants/theme";

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: PressableProps["onPress"];
};

export default function Card({ children, style, onPress }: Props) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        android_ripple={{ color: 'rgba(0,0,0,0.03)' }}
        style={({ pressed }) => [styles.card, style, pressed && styles.pressed]}
      >
        <View>{children}</View>
      </Pressable>
    );
  }

  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: Math.max(16, theme.radius.lg - 4),
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow,
  },
  pressed: {
    opacity: 0.95,
    transform: [{ scale: 0.998 }],
  },
});