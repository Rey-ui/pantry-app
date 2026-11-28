import { FlatList, StyleSheet, Text } from "react-native";

import { useTheme } from "@/hooks/use-theme";
import { selectFiltredProducts } from "@/redux/products/selectors";
import { useSelector } from "react-redux";
import ProductCard from "../ProductCard/ProductCard";

const ProductsList = () => {
  const filtredproducts = useSelector(selectFiltredProducts);
  const colors = useTheme();
  console.log(filtredproducts);
  return (
    <FlatList
      style={[styles.productList, { backgroundColor: colors.background }]}
      data={filtredproducts}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ProductCard item={item} />}
      ListEmptyComponent={
        <Text style={{ color: "#64748b" }}>No products yet</Text>
      }
    ></FlatList>
  );
};

export default ProductsList;

const styles = StyleSheet.create({
  productList: {
    flex: 1,

    width: "100%",
  },
});
