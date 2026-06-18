import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../constants/theme";

type HeaderProps = {
  title?: string;
  subtitle?: string;
  showLogo?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  back?: boolean;
  onBackPress?: () => void;
};

export function Header({
  title = "Eye Dry",
  subtitle,
  showLogo = true,
  rightIcon,
  onRightPress,
  back = false,
  onBackPress,
}: HeaderProps) {
  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        {back ? (
          <Pressable
            style={styles.iconButton}
            onPress={onBackPress ?? (() => router.back())}
          >
            <Ionicons name="chevron-back" size={22} color={theme.colors.primary} />
          </Pressable>
        ) : showLogo ? (
          <View style={styles.logoBubble}>
            <View style={styles.logoBubble}>
  <Ionicons name="water" size={20} color={theme.colors.primary} />
</View>
          </View>
        ) : null}

        <View style={styles.textWrap}>
          <Text style={styles.title}>{title}</Text>
          {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>

      {!!rightIcon && (
        <Pressable style={styles.iconButton} onPress={onRightPress}>
          <Ionicons name={rightIcon} size={20} color={theme.colors.primary} />
        </Pressable>
      )}
    </View>
  );
}

export default Header;

const styles = StyleSheet.create({
  wrap: {
    minHeight: 54,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    flex: 1,
  },
  textWrap: {
    flex: 1,
  },
  logoBubble: {
    width: 36,
    height: 36,
    borderRadius: 13,
    backgroundColor: theme.colors.surfaceBlue,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  logo: {
    width: 24,
    height: 24,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  subtitle: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "600",
    color: theme.colors.muted,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
});