/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    // Backgrounds
    background: "#F7F7F4",
    backgroundElement: "#FFFFFF",
    backgroundElevated: "#F0F2EE",
    backgroundSelected: "#E1F0E3",

    // Text
    text: "#1B1F1C",
    textSecondary: "#6E766F",
    textTertiary: "#949B95",
    textInverse: "#FFFFFF",

    // Borders
    border: "#E1E4DF",
    borderFocus: "#477A55",

    // Accent
    accent: "#477A55",
    accentHover: "#3B6848",
    accentSoft: "#E1F0E3",

    // Status
    success: "#2F7D46",
    warning: "rgba(210, 168, 107, 0.4)",
    danger: "#B93838",
    info: "#336FAD",

    // Navigation
    navBackground: "#FFFFFF",
    navActive: "#477A55",
    navInactive: "#89918B",

    // Modal overlay
    modalOverlay: "rgba(0,0,0,0.36)",
  },

  dark: {
    // Backgrounds
    background: "#080e0e",
    backgroundElement: "#141614",
    backgroundElevated: "#282C29",
    backgroundSelected: "#314235",

    // Text
    text: "#F4F5EF",
    textSecondary: "#A3B0A5",
    textTertiary: "#747D75",
    textInverse: "#1B1F1C",

    // Borders
    border: "#1b221d",
    borderFocus: "#A8D5AD",

    // Accent
    accent: "#A8D5AD",
    accentHover: "#C2E5C5",
    accentSoft: "#294032",

    // Status
    success: "#8DD39E",
    warning: "#3b3225",
    danger: "#EF8585",
    info: "#8DBBEF",

    // Navigation
    navBackground: "#1D211E",
    navActive: "#A8D5AD",
    navInactive: "#7E887F",

    // Modal overlay
    modalOverlay: "rgba(0,0,0,0.56)",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
