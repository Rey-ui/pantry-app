import HeaderHome from "@/components/pantry/HeaderHome/HeaderHome";
import ProductFilters from "@/components/pantry/ProductFilters/ProductFilters";
import ProductsList from "@/components/pantry/ProductsList/ProductsList";
import Statistics from "@/components/pantry/Statistics/Statistics";
import { useTheme } from "@/hooks/use-theme";
import { selectError, selectLoading } from "@/redux/products/selectors";
import { AntDesign } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

export default function HomeScreen() {
  const loader = useSelector(selectLoading);
  const error = useSelector(selectError);
  const colors = useTheme();

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      {/* <ScrollView style={styles.screenscroll}> */}
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <HeaderHome />
        <View style={styles.heroTextCont}>
          <Text style={[styles.heroText, { color: colors.text }]}>
            My pantry
          </Text>
          <Pressable
            style={styles.heroAddBtn}
            onPress={() => router.push("../product/add")}
          >
            <AntDesign
              style={{ color: colors.accent }}
              name="plus"
              size={18}
              color="black"
            />
            <Text style={[styles.heroAddBtnText, { color: colors.accent }]}>
              Add Product
            </Text>
          </Pressable>
        </View>
        <Statistics />
        <ProductFilters />
        <View style={styles.productsCont}>
          <View style={styles.productsHeader}>
            <Text style={[styles.productsHeaderTitle, { color: colors.text }]}>
              Recent items
            </Text>
            <Link
              style={[styles.productsHeaderLink, { color: colors.accent }]}
              href="/inventory"
            >
              View all
            </Link>
          </View>
          {loader && <ActivityIndicator size="small" />}
          <ProductsList />
          {error && <Text>{error}</Text>}
        </View>
      </View>

      {/* </ScrollView> */}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  listSection: {
    flex: 1,
  },
  errorText: {
    color: "#EF4444",
    textAlign: "center",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 15,
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  heroTextCont: {
    justifyContent: "space-between",
    flexDirection: "row",
    alignItems: "flex-end",
    width: "100%",
  },
  heroText: {
    fontWeight: 600,
    fontSize: 28,
  },
  heroAddBtn: {
    gap: 6,
    flexDirection: "row",
    padding: 4,
    alignItems: "center",
  },
  heroAddBtnText: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
  },
  productsCont: {
    flex: 1,
    width: "100%",
  },
  productsHeader: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingBottom: 10,
    alignItems: "center",
  },
  productsHeaderTitle: {
    fontWeight: 600,
    fontSize: 15,
    lineHeight: 19.6,
  },
  productsHeaderLink: {
    fontWeight: 400,
    fontSize: 14,
    lineHeight: 19.6,
  },
});
