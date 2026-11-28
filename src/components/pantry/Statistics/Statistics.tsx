import { getDaysLeft } from "@/helpers/currentDate";
import { useAppSelector } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { selectedProducts } from "@/redux/products/selectors";
import { StyleSheet, Text, View } from "react-native";

const Statistics = () => {
  const products = useAppSelector(selectedProducts);
  const colors = useTheme();
  const expiringProducts = products.filter((product) => {
    const getExpirationDate = getDaysLeft(product.expires_at);
    if (!getExpirationDate) return 0;
    return getExpirationDate <= 3;
  });
  const lowStockProducts = products.filter((product) => {
    return product.quantity < product.min_quantity;
  });
  return (
    <View style={styles.statistics}>
      <View
        style={[
          styles.statisticsBlock,
          { backgroundColor: colors.backgroundElement },
        ]}
      >
        <Text style={[styles.statisticsBlockCount, { color: colors.text }]}>
          {products.length}
        </Text>
        <Text
          style={[styles.statisticsBlockSub, { color: colors.textSecondary }]}
        >
          Total products
        </Text>
      </View>
      <View
        style={[
          styles.statisticsBlock,
          { backgroundColor: colors.backgroundElement },
        ]}
      >
        <Text style={[styles.statisticsBlockCount, { color: colors.text }]}>
          {expiringProducts.length}
        </Text>
        <Text
          style={[styles.statisticsBlockSub, { color: colors.textSecondary }]}
        >
          Expiring soon
        </Text>
      </View>
      <View
        style={[
          styles.statisticsBlock,
          { backgroundColor: colors.backgroundElement },
        ]}
      >
        <Text style={[styles.statisticsBlockCount, { color: colors.text }]}>
          {lowStockProducts.length}
        </Text>
        <Text
          style={[styles.statisticsBlockSub, { color: colors.textSecondary }]}
        >
          Low stock
        </Text>
      </View>
    </View>
  );
};

export default Statistics;

const styles = StyleSheet.create({
  statistics: {
    width: "100%",
    flexDirection: "row",
    gap: 8,
  },
  statisticsBlock: {
    //flexBasis: "33.3333%",
    alignItems: "flex-start",
    width: 111,
    height: 100,
    gap: 10,
    padding: 14,
    paddingBottom: 14,
    borderRadius: 16,
  },
  statisticsBlockCount: {
    fontWeight: 600,
    fontSize: 24,
    lineHeight: 33.6,
  },
  statisticsBlockSub: {
    fontWeight: 400,
    fontSize: 12,
    lineHeight: 14,
  },
});
