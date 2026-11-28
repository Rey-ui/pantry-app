/**
 * Learn more about light and dark modes:
 * https://docs.expo.dev/guides/color-schemes/
 */

// import { Colors } from '@/constants/theme';
// import { useColorScheme } from '@/hooks/use-color-scheme';

// export function useTheme() {
//   const scheme = useColorScheme();
//   const theme = scheme === 'dark' ? 'dark' : 'light';

//   return Colors[theme];
// }

import { Colors } from "@/constants/theme";
import { useAppSelector } from "@/hooks/redux-hooks";
import { useColorScheme } from "@/hooks/use-color-scheme";

export function useActiveTheme() {
  const themeMode = useAppSelector((state) => state.ui.themeMode);

  const systemTheme = useColorScheme();

  return themeMode === "system" ? (systemTheme ?? "light") : themeMode;
}

export function useTheme() {
  const activeTheme = useActiveTheme();

  return Colors[activeTheme];
}
