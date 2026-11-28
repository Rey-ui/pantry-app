import { FILTER_CATEGORIES } from "@/constants/constants";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { selectFilterByCategory } from "@/redux/filters/selectors";
import { filterByCategory } from "@/redux/filters/slice";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";
import { useSelector } from "react-redux";

type FilterCategory =
  | "all"
  | "other"
  | "dairy"
  | "meat"
  | "cereals"
  | "produce"
  | "fish"
  | "vegetables"
  | "fruits"
  | "legumes"
  | "bakery"
  | "canned"
  | "drinks"
  | "sauces-spices"
  | "snacks-sweets";

const ProductFilters = () => {
  const dispatch = useAppDispatch();
  const colors = useTheme();
  //   const getFilterByStatus = useSelector(selectFilterByStatus);
  const getFilterByCategory = useSelector(selectFilterByCategory);

  const handleFilterByCategory = (value: FilterCategory = "all") => {
    dispatch(filterByCategory(value));
  };
  return (
    <ScrollView
      style={styles.filtersCont}
      contentContainerStyle={{
        //  maxHeight: 100,

        //  flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        flexWrap: "wrap",

        padding: 10,
        gap: 5,
      }}
      nestedScrollEnabled={true}
    >
      {FILTER_CATEGORIES.map((item) => (
        <Pressable
          style={[
            styles.category,
            {
              backgroundColor:
                getFilterByCategory === item
                  ? colors.accent
                  : colors.backgroundElement,
            },
          ]}
          key={item}
          onPress={() => {
            handleFilterByCategory(item);
          }}
        >
          <Text
            style={[
              styles.categoryText,
              {
                color:
                  getFilterByCategory === item
                    ? colors.textInverse
                    : colors.textSecondary,
              },
            ]}
          >
            {item}
          </Text>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default ProductFilters;

const styles = StyleSheet.create({
  filtersCont: {
    // flex: 1,
    height: 120,
    width: "100%",
    flexGrow: 0,
  },
  category: {
    padding: 16,
    paddingTop: 13,
    paddingBottom: 13,
    borderRadius: 100,
  },
  categoryText: {
    fontWeight: 500,
    fontSize: 12,
    lineHeight: 16.6,
  },
});
