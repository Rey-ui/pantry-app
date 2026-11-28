import { NativeTabs } from "expo-router/native-tabs";

import { useTheme } from "@/hooks/use-theme";
import { FontAwesome5, MaterialCommunityIcons } from "@expo/vector-icons";
import { VectorIcon } from "expo-router";

export default function AppTabs() {
  const colors = useTheme();
  return (
    <NativeTabs
      backgroundColor={colors.navBackground}
      indicatorColor={colors.backgroundSelected}
      tintColor={colors.accentHover}
      iconColor={{
        default: colors.accent,
        selected: colors.accentHover,
      }}
      labelStyle={{
        default: { color: colors.accent, fontSize: 12 },
        selected: {
          color: colors.accentHover,
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <NativeTabs.Trigger name="index">
        <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={<VectorIcon family={FontAwesome5} name="home" />}
        />
      </NativeTabs.Trigger>

      <NativeTabs.Trigger name="inventory">
        <NativeTabs.Trigger.Label>inventory</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          src={
            <VectorIcon family={MaterialCommunityIcons} name="fridge-outline" />
          }
        />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
