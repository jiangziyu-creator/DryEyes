import { colors } from "./colors";

export const theme = {
  colors,

  radius: {
    sm: 8,
    md: 12,
    lg: 18,
    xl: 24,
    pill: 999,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
  },

  typography: {
    title: {
      fontSize: 30,
      lineHeight: 36,
      fontWeight: "900" as const,
    },
    heading: {
      fontSize: 22,
      lineHeight: 28,
      fontWeight: "900" as const,
    },
    body: {
      fontSize: 16,
      lineHeight: 24,
      fontWeight: "400" as const,
    },
    label: {
      fontSize: 14,
      lineHeight: 20,
      fontWeight: "800" as const,
    },
  },

  shadow: {
    shadowColor: "#2d3748",
    shadowOpacity: 0.06,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 2,
  },
};

export type Theme = typeof theme;