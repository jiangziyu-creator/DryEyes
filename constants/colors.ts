const palette = {
  background: "#f6f9ff",
  surface: "#ffffff",
  card: "#ffffff",
  surfaceContainer: "#eef4fc",

  primary: "#075fab",
  primarySoft: "#d4e3ff",
  primaryDark: "#003260",
  primaryLight: "#a4c9ff",

  secondary: "#576065",
  secondarySoft: "#dbe4ea",

  text: "#161c22",
  textSoft: "#414751",
  muted: "#576065",

  border: "#d4dbe2",
  outline: "#727782",

  success: "#2f9e73",
  successSoft: "#e6f6ef",

  warning: "#b7791f",
  warningSoft: "#fff7ed",

  danger: "#ba1a1a",
  dangerSoft: "#ffdad6",

  error: "#ba1a1a",
  errorSoft: "#ffdad6",

  white: "#ffffff",
  black: "#000000",
};

export const colors = {
  ...palette,

  // lower-case compatibility
  primarysoft: palette.primarySoft,
  primarydark: palette.primaryDark,
  primarylight: palette.primaryLight,
  secondarysoft: palette.secondarySoft,
  textsoft: palette.textSoft,
  successsoft: palette.successSoft,
  warningsoft: palette.warningSoft,
  dangersoft: palette.dangerSoft,
  errorsoft: palette.errorSoft,

  // alternate names
  textMuted: palette.muted,
  textmuted: palette.muted,
  softText: palette.textSoft,
  softtext: palette.textSoft,

  surfaceSoft: palette.surfaceContainer,
  surfacesoft: palette.surfaceContainer,
  surfaceContainerLow: palette.surfaceContainer,
  surfacecontainerlow: palette.surfaceContainer,

  // material-style aliases
  onSurface: palette.text,
  onsurface: palette.text,
  onSurfaceVariant: palette.textSoft,
  onsurfacevariant: palette.textSoft,
  onPrimary: palette.white,
  onprimary: palette.white,
  primaryContainer: "#5d9cec",
  primarycontainer: "#5d9cec",
  onPrimaryContainer: palette.primaryDark,
  onprimarycontainer: palette.primaryDark,
  outlineVariant: "#c1c6d3",
  outlinevariant: "#c1c6d3",
};