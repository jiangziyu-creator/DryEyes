import { colors } from "./colors";

export const theme = {
  colors,
  radius: {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 22,
    pill: 999,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
  },
  shadow: {
    card: {
      shadowColor: "#1D2939",
      shadowOpacity: 0.06,
      shadowRadius: 12,
      shadowOffset: { width: 0, height: 5 },
      elevation: 2,
    },
  },
  typography: {
    title: {
      fontSize: 28,
      lineHeight: 34,
      fontWeight: "900" as const,
      color: colors.text,
    },
    heading: {
      fontSize: 22,
      lineHeight: 28,
      fontWeight: "900" as const,
      color: colors.text,
    },
    subheading: {
      fontSize: 18,
      lineHeight: 24,
      fontWeight: "800" as const,
      color: colors.text,
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: "400" as const,
      color: colors.text,
    },
    small: {
      fontSize: 13,
      lineHeight: 18,
      fontWeight: "500" as const,
      color: colors.muted,
    },
    label: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "800" as const,
      color: colors.text,
    },
    tiny: {
      fontSize: 11,
      lineHeight: 14,
      fontWeight: "900" as const,
      color: colors.muted,
      letterSpacing: 0.8,
    },
  },
};