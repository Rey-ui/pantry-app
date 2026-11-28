import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { selectFilterByName } from "@/redux/filters/selectors";
import { setNameFilter } from "@/redux/filters/slice";
import { FontAwesome6 } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { useSelector } from "react-redux";

const SearchBox = () => {
  const dispatch = useAppDispatch();
  const filter = useSelector(selectFilterByName);
  const colors = useTheme();
  const [focusedField, setFocusedField] = useState<null>(null);
  return (
    <View style={styles.searchCont}>
      <FontAwesome6
        style={[styles.searchContGlass, { color: colors.textSecondary }]}
        name="magnifying-glass"
        size={16}
        color="black"
      />
      <TextInput
        style={[
          styles.searchInput,
          {
            color: colors.textSecondary,
            backgroundColor: colors.backgroundElement,
          },
        ]}
        value={filter}
        placeholderTextColor={colors.textSecondary}
        onChangeText={(text) => dispatch(setNameFilter(text))}
        placeholder="Search products..."
      />
    </View>
  );
};

export default SearchBox;
const styles = StyleSheet.create({
  searchCont: {
    position: "relative",
    width: "100%",
  },
  searchContGlass: {
    position: "absolute",
    zIndex: 1000,
    top: 16,
    left: 16,
  },
  searchInput: {
    borderRadius: 16,
    fontSize: 16,
    padding: 16,
    paddingLeft: 48,
    width: "100%",
  },
});
