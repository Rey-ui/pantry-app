import { getDaysLeft } from "@/helpers/currentDate";
import { useTheme } from "@/hooks/use-theme";
import { PantryItem } from "@/types/pantry";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

interface ItemType {
  item: PantryItem;
}
const ProductCard = ({ item }: ItemType) => {
  const getCurrentTime = getDaysLeft(item.expires_at);

  const colors = useTheme();
  const expirationLabel =
    getCurrentTime === null
      ? "No expiration"
      : getCurrentTime < 0
        ? "Expired"
        : getCurrentTime === 0
          ? "today"
          : getCurrentTime === 1
            ? "tomorrow"
            : `${getCurrentTime} days`;
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/product/[id]",
          params: { id: item.id },
        })
      }
    >
      <View style={[styles.productCont, { borderBottomColor: colors.border }]}>
        <View style={styles.productInfo}>
          {item.image_url ? (
            <Image
              source={{ uri: `${item.image_url}` }}
              style={styles.productInfoImg}
              resizeMode="cover"
            />
          ) : (
            <MaterialCommunityIcons
              name="food-variant"
              size={60}
              color="#4F8A65"
            />
          )}
          <View style={styles.productInfoTextCont}>
            <Text
              style={[styles.productName, { color: colors.text }]}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {item.name}
            </Text>
            <View style={styles.productInfoText}>
              <Text
                style={[
                  styles.productQuantityAndCategory,
                  { color: colors.textSecondary },
                ]}
              >
                {item.quantity} {item.unit}
              </Text>
              <Text>·</Text>
              <Text
                style={[
                  styles.productQuantityAndCategory,
                  { color: colors.textSecondary },
                ]}
              >
                {item.category}
              </Text>
            </View>
          </View>
        </View>
        <Text
          style={[
            styles.productExpiresAt,
            {
              backgroundColor:
                getCurrentTime! < 0
                  ? colors.danger
                  : getCurrentTime! < 3
                    ? colors.warning
                    : colors.backgroundElement,
              color: getCurrentTime! < 3 ? "#d2a86b" : colors.text,
            },
          ]}
        >
          {expirationLabel}
        </Text>
      </View>
    </Pressable>
  );
};

export default ProductCard;
const styles = StyleSheet.create({
  productCont: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
    paddingHorizontal: 6,

    borderBottomWidth: 1.5,
  },
  productInfo: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  productInfoImg: {
    width: 60,
    height: 60,
    borderRadius: 16,
  },
  productInfoTextCont: {
    gap: 4,
  },
  productName: {
    fontWeight: 600,
    fontSize: 15,
    lineHeight: 21,
    maxWidth: "55%",
  },
  productInfoText: {
    flexDirection: "row",
    gap: 4,
    alignItems: "center",
  },
  productQuantityAndCategory: {
    fontWeight: 400,
    fontSize: 13,
    lineHeight: 16.8,
  },
  productExpiresAt: {
    padding: 4,
    paddingHorizontal: 8,
    borderRadius: 100,
    fontWeight: 500,
    fontSize: 12,
    lineHeight: 16.8,
  },
});
