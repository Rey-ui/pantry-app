import AddProductForm from "@/components/pantry/AddProductForm/AddProductForm";
import { useTheme } from "@/hooks/use-theme";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const add = () => {
  const colors = useTheme();

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {" "}
        <AddProductForm />
      </View>

      {/* <Pressable onPress={() => router.back()}>
        <Text>Back</Text>
      </Pressable> */}
    </SafeAreaView>
  );
};

export default add;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 25,
    gap: 14,
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
});
