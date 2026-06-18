import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View, ViewStyle } from "react-native";
import { theme } from "../../constants/theme";

type AppHeaderProps = {
  title?: string;
  subtitle?: string;
  back?: boolean;
  showBack?: boolean;
  showLogo?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightPress?: () => void;
  onBackPress?: () => void;
  style?: ViewStyle;
};

export default function AppHeader({
  title = "Eye Dry",
  subtitle,
  back = false,
  showBack,
  showLogo = true,
  rightIcon,
  onRightPress,
  onBackPress,
  style,
}: AppHeaderProps) {
  const shouldShowBack = showBack ?? back;

  return (
    <View style={[styles.header, style]}>
      <View style={styles.left}>
        {shouldShowBack ? (
          <Pressable
            style={styles.iconButton}
            onPress={onBackPress ?? (() => router.back())}
          >
            <Ionicons name="chevron-back" size={21} color={theme.colors.primary} />
          </Pressable>
        ) : showLogo ? (
          <View style={styles.logoButton}>
            <Ionicons name="water" size={18} color={theme.colors.primary} />
          </View>
        ) : null}

        <View style={styles.titleWrap}>
          <Text style={styles.title} numberOfLines={1}>
            {title}
          </Text>
          {!!subtitle && (
            <Text style={styles.subtitle} numberOfLines={1}>
              {subtitle}
            </Text>
          )}
        </View>
      </View>

      {!!rightIcon && (
        <Pressable style={styles.iconButton} onPress={onRightPress}>
          <Ionicons name={rightIcon} size={19} color={theme.colors.primary} />
        </Pressable>
      )}
    </View>
  );
}

export { AppHeader };

const styles = StyleSheet.create({
  header: {
    minHeight: 50,
    paddingTop: 2,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingRight: 10,
  },
  logoButton: {
    width: 35,
    height: 35,
    borderRadius: 13,
    backgroundColor: theme.colors.surfaceBlue,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  iconButton: {
    width: 35,
    height: 35,
    borderRadius: 13,
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  titleWrap: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: theme.colors.primary,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "900",
  },
  subtitle: {
    color: theme.colors.muted,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "700",
  },
});