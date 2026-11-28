import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";

import { useAppDispatch } from "@/hooks/redux-hooks";
import { useActiveTheme, useTheme } from "@/hooks/use-theme";
import { setThemeMode } from "@/redux/ui/slice";

export function ThemeToggle() {
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const activeTheme = useActiveTheme();

  const isDark = activeTheme === "dark";

  const toggleTheme = () => {
    dispatch(setThemeMode(isDark ? "light" : "dark"));
  };

  return (
    <Pressable
      onPress={toggleTheme}
      accessibilityRole="button"
      accessibilityLabel={
        isDark ? "Switch to light theme" : "Switch to dark theme"
      }
      style={[styles.button, { backgroundColor: colors.backgroundElevated }]}
    >
      <Ionicons
        name={isDark ? "moon-outline" : "sunny-outline"}
        size={24}
        color={colors.text}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
});
