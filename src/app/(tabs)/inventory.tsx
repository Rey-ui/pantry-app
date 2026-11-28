import ProductsList from "@/components/pantry/ProductsList/ProductsList";
import SearchBox from "@/components/pantry/SearchBox/SearchBox";
import { FILTER_STAUS } from "@/constants/constants";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { selectFilterByStatus } from "@/redux/filters/selectors";
import { filterByStatus } from "@/redux/filters/slice";
import {
  selectedProducts,
  selectError,
  selectLoading,
} from "@/redux/products/selectors";
import { AntDesign } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

type FilterStatus = "all" | "expired" | "expiring" | "low-stock";

export default function InventoryScreen() {
  const loader = useAppSelector(selectLoading);
  const error = useAppSelector(selectError);
  const products = useAppSelector(selectedProducts);
  const colors = useTheme();
  const dispatch = useAppDispatch();
  const getFilterByStatus = useAppSelector(selectFilterByStatus);
  const handleFilterByCategory = (value: FilterStatus = "all") => {
    dispatch(filterByStatus(value));
  };

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.inventoryHeader}>
          <Text style={[styles.inventoryHeaderTitle, { color: colors.text }]}>
            Inventory
          </Text>
          <Text
            style={[
              styles.inventoryHeaderCount,
              { color: colors.textSecondary },
            ]}
          >
            {products.length} products
          </Text>
        </View>
        <View style={styles.inventorySearchCont}>
          <SearchBox />
          <View style={styles.inventorySearchFilters}>
            {FILTER_STAUS.map((item) => (
              <Pressable
                style={[
                  styles.status,
                  {
                    backgroundColor:
                      getFilterByStatus === item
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
                    styles.statusText,
                    {
                      color:
                        getFilterByStatus === item
                          ? colors.textInverse
                          : colors.textSecondary,
                    },
                  ]}
                >
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View
          style={{
            flex: 1,
          }}
        >
          {loader && <ActivityIndicator size="small" />}
          <ProductsList />
          {error && <Text>{error}</Text>}
        </View>

        <Pressable
          style={[styles.inventoryAddBtn, { backgroundColor: colors.accent }]}
          onPress={() => router.push("../product/add")}
        >
          <AntDesign
            style={{ color: colors.textInverse }}
            name="plus"
            size={18}
          />
          <Text
            style={[styles.inventoryAddBtnText, { color: colors.textInverse }]}
          >
            Add Product
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 0,
    gap: 14,
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  inventoryHeader: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "flex-end",
    width: "100%",
  },
  inventoryHeaderTitle: {
    fontWeight: 600,
    fontSize: 28,
  },
  inventoryHeaderCount: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
  },
  inventorySearchCont: {
    width: "100%",
    gap: 14,
  },
  inventorySearchFilters: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    flexWrap: "wrap",
    width: "100%",
    padding: 10,
    gap: 5,
  },
  status: {
    padding: 16,
    paddingTop: 13,
    paddingBottom: 13,
    borderRadius: 100,
  },
  statusText: {
    fontWeight: 500,
    fontSize: 12,
    lineHeight: 16.6,
  },
  inventoryAddBtn: {
    width: "100%",
    paddingBottom: 16,
    flexDirection: "row",
    justifyContent: "center",
    paddingTop: 16,
    borderRadius: 16,
    marginTop: 25,
    gap: 8,
    // position: "absolute",
    // bottom: 0,
  },
  inventoryAddBtnText: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
    textAlign: "center",
  },
});
