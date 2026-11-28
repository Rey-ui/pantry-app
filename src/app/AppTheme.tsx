import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useActiveTheme, useTheme } from "@/hooks/use-theme";
import { setThemeMode } from "@/redux/ui/slice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";

const THEME_KEY = "pantry_theme";

export function AppTheme({ children }: { children: React.ReactNode }) {
  const colors = useTheme();
  const activeTheme = useActiveTheme();

  const baseTheme = activeTheme === "dark" ? DarkTheme : DefaultTheme;

  const navigationTheme = {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.accent,
      background: colors.background,
      card: colors.navBackground,
      text: colors.text,
      border: colors.border,
      notification: colors.danger,
    },
  };
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.ui.themeMode);
  const [themeLoaded, setThemeLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    const loadTheme = async () => {
      try {
        const saved = await AsyncStorage.getItem(THEME_KEY);

        if (!active) return;

        if (saved === "light" || saved === "dark" || saved === "system") {
          dispatch(setThemeMode(saved));
        }
      } catch (error) {
        console.log(error);
      } finally {
        if (active) setThemeLoaded(true);
      }
    };

    void loadTheme();

    return () => {
      active = false;
    };
  }, [dispatch]);

  useEffect(() => {
    if (!themeLoaded) return;

    void AsyncStorage.setItem(THEME_KEY, themeMode).catch(console.warn);
  }, [themeMode, themeLoaded]);

  if (!themeLoaded) return null;
  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={activeTheme === "dark" ? "light" : "dark"} />
      {children}
    </ThemeProvider>
  );
}
