import { calculateCoefficient } from "@/helpers/calculateCoefficient";
import { getDaysLeft } from "@/helpers/currentDate";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { deleteProduct, updateProduct } from "@/redux/products/operations";
import { selectedProducts } from "@/redux/products/selectors";
import { PantryItem } from "@/types/pantry";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useSelector } from "react-redux";

const ProductDetails = () => {
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();

  const products = useSelector(selectedProducts);
  const product: PantryItem | null =
    products.find((item) => item.id === id) ?? null;

  const [quantityCounter, setQuantityCounter] = useState(
    product?.quantity ?? 0,
  );

  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const coefficient = product ? calculateCoefficient(product.unit) : 0.1;

  const daysLeft = product ? getDaysLeft(product.expires_at) : null;

  useEffect(() => {
    if (product) {
      setQuantityCounter(product.quantity);
    }
  }, [product?.id, product?.quantity]);

  const expirationLabel =
    daysLeft === null
      ? ""
      : daysLeft < 0
        ? "Expired"
        : daysLeft === 0
          ? "Today"
          : daysLeft === 1
            ? "Tomorrow"
            : `In ${daysLeft} days`;

  const expirationDate = product?.expires_at
    ? new Date(`${product.expires_at}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "No expiration";

  const addedDate = product?.created_at
    ? new Date(product.created_at).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : "";

  const isLowStock = product ? product.quantity <= product.min_quantity : false;

  const hasChanges = product ? quantityCounter !== product.quantity : false;

  const expirationColor =
    daysLeft !== null && daysLeft < 0
      ? colors.danger
      : daysLeft !== null && daysLeft <= 3
        ? colors.warning
        : colors.success;

  const handleSave = async () => {
    if (!product || isUpdating || isDeleting) return;

    try {
      setIsUpdating(true);

      await dispatch(
        updateProduct({
          ...product,
          quantity: quantityCounter,
        }),
      ).unwrap();

      setIsEditing(false);
    } catch {
      Alert.alert("Error", "Could not update product");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (!product || isUpdating || isDeleting) return;

    try {
      setIsDeleting(true);

      await dispatch(deleteProduct(product.id)).unwrap();

      router.back();
    } catch {
      Alert.alert("Error", "Could not delete product");
    } finally {
      setIsDeleting(false);
    }
  };

  const confirmDelete = () => {
    Alert.alert(
      "Delete product?",
      `Are you sure you want to delete ${product?.name}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => void handleDelete(),
        },
      ],
    );
  };

  const increaseQuantity = () => {
    if (!coefficient) return;

    setQuantityCounter((prev) => Math.round((prev + coefficient) * 100) / 100);
  };

  const decreaseQuantity = () => {
    if (!coefficient) return;

    setQuantityCounter((prev) =>
      Math.max(0, Math.round((prev - coefficient) * 100) / 100),
    );
  };

  const handleEditPress = () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    if (!hasChanges) {
      setIsEditing(false);
      return;
    }

    void handleSave();
  };

  if (!product) {
    return (
      <SafeAreaView
        style={[styles.screen, { backgroundColor: colors.background }]}
      >
        <Stack.Screen options={{ headerShown: false }} />

        <View style={styles.notFound}>
          <Text style={{ color: colors.textSecondary }}>Product not found</Text>

          <Pressable onPress={() => router.back()}>
            <Text style={{ color: colors.accent }}>Go back</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.container}
      >
        <View style={styles.topSection}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={[
                styles.iconButton,
                { backgroundColor: colors.backgroundElement },
              ]}
              accessibilityLabel="Go back"
            >
              <Ionicons name="arrow-back" size={24} color={colors.text} />
            </Pressable>

            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Product details
            </Text>

            <Pressable
              style={[
                styles.iconButton,
                { backgroundColor: colors.backgroundElement },
              ]}
              onPress={() =>
                Alert.alert("Product options", "", [
                  {
                    text: "Edit quantity",
                    onPress: () => setIsEditing(true),
                  },
                  {
                    text: "Delete product",
                    style: "destructive",
                    onPress: confirmDelete,
                  },
                  { text: "Cancel", style: "cancel" },
                ])
              }
              accessibilityLabel="Product options"
            >
              <Ionicons
                name="ellipsis-horizontal"
                size={24}
                color={colors.text}
              />
            </Pressable>
          </View>

          {/* Product image */}
          <View style={styles.imageContainer}>
            {product.image_url ? (
              <Image
                source={{ uri: product.image_url }}
                style={[
                  styles.productImg,
                  {
                    backgroundColor: colors.backgroundElement,
                  },
                ]}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  styles.productImg,
                  styles.imagePlaceholder,
                  {
                    backgroundColor: colors.backgroundElement,
                  },
                ]}
              >
                <Ionicons
                  name="image-outline"
                  size={52}
                  color={colors.textTertiary}
                />
              </View>
            )}

            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{product.category}</Text>
            </View>
          </View>

          {/* Main product info */}
          <View style={styles.productMainInfo}>
            <View style={styles.productMainInfoLeft}>
              <Text
                numberOfLines={2}
                style={[styles.productName, { color: colors.text }]}
              >
                {product.name}
              </Text>

              <Text
                style={[
                  styles.productCategory,
                  { color: colors.textSecondary },
                ]}
              >
                {product.category}
              </Text>
            </View>

            <View
              style={[
                styles.productQuantityBadge,
                {
                  backgroundColor: colors.backgroundElement,
                },
              ]}
            >
              <Text style={[styles.productQuantity, { color: colors.text }]}>
                {product.quantity} {product.unit}
              </Text>
            </View>
          </View>

          {/* Information card */}
          <View
            style={[
              styles.productBottomInfo,
              {
                backgroundColor: colors.backgroundElement,
              },
            ]}
          >
            {/* Expiration */}
            <View style={styles.infoRow}>
              <Ionicons
                name="calendar-outline"
                size={26}
                color={
                  daysLeft === null ? colors.textSecondary : expirationColor
                }
              />

              <View style={styles.infoText}>
                <Text
                  style={[styles.infoLabel, { color: colors.textSecondary }]}
                >
                  Expiration date
                </Text>

                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {expirationDate}
                </Text>
              </View>

              {daysLeft !== null && (
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: `${expirationColor}20`,
                    },
                  ]}
                >
                  <Text
                    style={[styles.statusBadgeText, { color: expirationColor }]}
                  >
                    {expirationLabel}
                  </Text>
                </View>
              )}
            </View>

            <View
              style={[styles.divider, { backgroundColor: colors.border }]}
            />

            {/* Minimum quantity */}
            <View style={styles.infoRow}>
              <Ionicons
                name="cube-outline"
                size={26}
                color={colors.textSecondary}
              />

              <View style={styles.infoText}>
                <Text
                  style={[styles.infoLabel, { color: colors.textSecondary }]}
                >
                  Minimum quantity
                </Text>

                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {product.min_quantity} {product.unit}
                </Text>
              </View>

              <Text
                style={[
                  styles.stockLabel,
                  {
                    color: isLowStock ? colors.warning : colors.text,
                  },
                ]}
              >
                {isLowStock ? "Low stock" : "Stocked"}
              </Text>
            </View>

            {/* Quantity editor */}
            {isEditing && (
              <>
                <View
                  style={[styles.divider, { backgroundColor: colors.border }]}
                />

                <View style={styles.editRow}>
                  <Text
                    style={[styles.editLabel, { color: colors.textSecondary }]}
                  >
                    Adjust quantity
                  </Text>

                  <View style={styles.stepper}>
                    <Pressable
                      onPress={decreaseQuantity}
                      disabled={isUpdating || isDeleting}
                      style={[
                        styles.stepperButton,
                        {
                          backgroundColor: colors.backgroundElevated,
                        },
                      ]}
                    >
                      <Ionicons name="remove" size={20} color={colors.text} />
                    </Pressable>

                    <Text style={[styles.stepperValue, { color: colors.text }]}>
                      {quantityCounter} {product.unit}
                    </Text>

                    <Pressable
                      onPress={increaseQuantity}
                      disabled={isUpdating || isDeleting}
                      style={[
                        styles.stepperButton,
                        {
                          backgroundColor: colors.backgroundElevated,
                        },
                      ]}
                    >
                      <Ionicons name="add" size={20} color={colors.text} />
                    </Pressable>
                  </View>
                </View>
              </>
            )}
          </View>

          {/* Additional metadata */}
          <View style={styles.metadataRow}>
            <Ionicons
              name="time-outline"
              size={18}
              color={colors.textSecondary}
            />

            <Text
              style={[styles.metadataText, { color: colors.textSecondary }]}
            >
              Added {addedDate}
            </Text>
          </View>
        </View>

        {/* Bottom actions */}
        <View style={styles.actions}>
          <Pressable
            disabled={isUpdating || isDeleting}
            onPress={handleEditPress}
            style={[
              styles.primaryButton,
              {
                backgroundColor: colors.accent,
                opacity: isUpdating || isDeleting ? 0.6 : 1,
              },
            ]}
          >
            {isUpdating ? (
              <ActivityIndicator size="small" color={colors.textInverse} />
            ) : (
              <>
                <Ionicons
                  name={isEditing ? "checkmark-outline" : "create-outline"}
                  size={22}
                  color={colors.textInverse}
                />

                <Text
                  style={[
                    styles.primaryButtonText,
                    { color: colors.textInverse },
                  ]}
                >
                  {isEditing ? (hasChanges ? "Save changes" : "Done") : "Edit"}
                </Text>
              </>
            )}
          </Pressable>

          <Pressable
            disabled={isUpdating || isDeleting}
            onPress={confirmDelete}
            style={[
              styles.deleteButton,
              {
                borderColor: colors.border,
                backgroundColor: colors.backgroundElement,
                opacity: isUpdating || isDeleting ? 0.6 : 1,
              },
            ]}
          >
            {isDeleting ? (
              <ActivityIndicator size="small" color={colors.danger} />
            ) : (
              <>
                <Ionicons
                  name="trash-outline"
                  size={22}
                  color={colors.danger}
                />

                <Text
                  style={[styles.deleteButtonText, { color: colors.danger }]}
                >
                  Delete
                </Text>
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
    justifyContent: "space-between",
    gap: 32,
  },

  topSection: {
    gap: 26,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  iconButton: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    flex: 1,
    fontSize: 22,
    fontWeight: "600",
  },

  // Image
  imageContainer: {
    width: "100%",
    position: "relative",
  },

  productImg: {
    width: "100%",
    aspectRatio: 1.58,
    borderRadius: 26,
  },

  imagePlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },

  categoryBadge: {
    position: "absolute",
    top: 18,
    left: 18,
    backgroundColor: "rgba(23,25,25,0.85)",
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  categoryBadgeText: {
    color: "#F1F4F1",
    fontSize: 13,
    fontWeight: "500",
  },

  // Product title and quantity
  productMainInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },

  productMainInfoLeft: {
    flex: 1,
    gap: 5,
  },

  productName: {
    fontSize: 36,
    lineHeight: 42,
    fontWeight: "600",
  },

  productCategory: {
    fontSize: 16,
    lineHeight: 22,
  },

  productQuantityBadge: {
    minHeight: 64,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 18,
    justifyContent: "center",
  },

  productQuantity: {
    fontSize: 22,
    fontWeight: "500",
  },

  // Information card
  productBottomInfo: {
    padding: 20,
    borderRadius: 24,
    gap: 22,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    minHeight: 48,
  },

  infoText: {
    flex: 1,
    gap: 5,
  },

  infoLabel: {
    fontSize: 13,
    lineHeight: 18,
  },

  infoValue: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "500",
  },

  divider: {
    height: 1,
    width: "100%",
  },

  statusBadge: {
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  statusBadgeText: {
    fontSize: 13,
    fontWeight: "600",
  },

  stockLabel: {
    fontSize: 13,
    fontWeight: "500",
  },

  // Quantity editor
  editRow: {
    gap: 14,
  },

  editLabel: {
    fontSize: 13,
  },

  stepper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  stepperButton: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },

  stepperValue: {
    flex: 1,
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },

  // Additional info
  metadataRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  metadataText: {
    fontSize: 14,
    lineHeight: 20,
  },

  // Bottom buttons
  actions: {
    gap: 14,
    paddingTop: 12,
  },

  primaryButton: {
    minHeight: 64,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 20,
  },

  primaryButtonText: {
    fontSize: 17,
    fontWeight: "600",
  },

  deleteButton: {
    minHeight: 64,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 20,
  },

  deleteButtonText: {
    fontSize: 17,
    fontWeight: "600",
  },

  notFound: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
});

// import { calculateCoefficient } from "@/helpers/calculateCoefficient";
// import { getDaysLeft } from "@/helpers/currentDate";
// import { useAppDispatch } from "@/hooks/redux-hooks";
// import { useTheme } from "@/hooks/use-theme";
// import { deleteProduct, updateProduct } from "@/redux/products/operations";
// import { selectedProducts } from "@/redux/products/selectors";
// import { PantryItem } from "@/types/pantry";
// import { Entypo, Fontisto } from "@expo/vector-icons";
// import { router, useLocalSearchParams } from "expo-router";
// import { useEffect, useState } from "react";
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Pressable,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { useSelector } from "react-redux";

// const ProductDetails = () => {
//   const dispatch = useAppDispatch();
//   const colors = useTheme();
//   const { id } = useLocalSearchParams<{ id: string }>();

//   const products = useSelector(selectedProducts);
//   const product: PantryItem | null =
//     products.find((el) => el.id === id) || null;

//   const [quantityCounter, setQuantityCounter] = useState<number>(
//     product?.quantity ?? 0,
//   );
//   const [isUpdating, setIsUpdating] = useState(false);
//   const [isDeleting, setIsDeleting] = useState(false);
//   const getUnitCoefficient = product ? calculateCoefficient(product.unit) : 0.1;
//   const getCurrentTime = getDaysLeft(product!.expires_at);

//   useEffect(() => {
//     if (product) {
//       setQuantityCounter(product.quantity);
//     }
//   }, [product?.id, product?.quantity]);

//   const expirationLabel =
//     getCurrentTime === null
//       ? "No expiration"
//       : getCurrentTime < 0
//         ? "Expired"
//         : getCurrentTime === 0
//           ? "today"
//           : getCurrentTime === 1
//             ? "tomorrow"
//             : `${getCurrentTime} days`;

//   const handleSave = async () => {
//     if (!product || isUpdating || isDeleting) return;

//     try {
//       setIsUpdating(true);
//       await dispatch(
//         updateProduct({ ...product, quantity: quantityCounter }),
//       ).unwrap();
//     } catch {
//       Alert.alert("Error", "Could not update product");
//     } finally {
//       setIsUpdating(false);
//     }
//   };

//   const handleDelete = async () => {
//     if (!product || isUpdating || isDeleting) return;

//     try {
//       setIsDeleting(true);

//       await dispatch(deleteProduct(id)).unwrap();
//       router.back();
//     } catch {
//       Alert.alert("Error", "Could not delete product");
//     } finally {
//       setIsDeleting(false);
//     }
//   };

//   const increaseQuantity = () => {
//     if (getUnitCoefficient) {
//       setQuantityCounter(
//         (prev) => Math.round((prev + getUnitCoefficient) * 100) / 100,
//       );
//     }
//   };

//   const decreaseQuantity = () => {
//     if (getUnitCoefficient) {
//       setQuantityCounter((prev) =>
//         Math.max(0, Math.round((prev - getUnitCoefficient) * 100) / 100),
//       );
//     }
//   };
//   if (!product) {
//     return (
//       <View style={{ flex: 1, justifyContent: "center" }}>
//         <Text>Product not found</Text>
//       </View>
//     );
//   }
//   return (
//     <SafeAreaView style={styles.screen}>
//       <View style={[styles.container, { backgroundColor: colors.background }]}>
//         <View style={styles.productInfo}>
//           <Image
//             source={{ uri: `${product.image_url}` }}
//             style={styles.productImg}
//             resizeMode="cover"
//           />
//           <View style={styles.productMainInfo}>
//             <View style={styles.productMainInfLeft}>
//               <Text style={[styles.productName, { color: colors.text }]}>
//                 {product.name}
//               </Text>
//               <Text
//                 style={[
//                   styles.productCategory,
//                   { color: colors.textSecondary },
//                 ]}
//               >
//                 {product.category}
//               </Text>
//             </View>
//             <Text
//               style={[
//                 styles.productQuantity,
//                 {
//                   color: colors.text,
//                   backgroundColor: colors.backgroundElement,
//                 },
//               ]}
//             >
//               {product.quantity} {product.unit}
//             </Text>
//           </View>
//           <View
//             style={[
//               styles.productBottomInfo,
//               {
//                 backgroundColor: colors.backgroundElement,
//               },
//             ]}
//           >
//             <View style={styles.productBottomInfoContent}>
//               <Fontisto name="date" size={24} color="black" />

//               <View>
//                 <Text>Expiration date</Text>
//                 <Text>{expirationLabel}</Text>
//               </View>
//             </View>
//             <View style={styles.productBottomInfoContent}>
//               <Entypo name="dropbox" size={24} color="black" />

//               <View>
//                 <Text>Minimum quantity</Text>
//                 <Text>
//                   {product.min_quantity} {product.unit}
//                 </Text>
//               </View>
//             </View>
//             <View>
//               <Pressable onPress={() => increaseQuantity()}>
//                 <Text>+++++++</Text>
//               </Pressable>
//               <Text>{quantityCounter?.toFixed(1)}</Text>
//               <Pressable onPress={() => decreaseQuantity()}>
//                 <Text>-----</Text>
//               </Pressable>
//             </View>
//           </View>
//         </View>

//         <View>
//           <View>
//             {isUpdating && <ActivityIndicator size="small" />}
//             {quantityCounter !== product?.quantity && (
//               <Pressable
//                 disabled={isUpdating || isDeleting}
//                 onPress={() => handleSave()}
//               >
//                 <Text>save update</Text>
//               </Pressable>
//             )}
//           </View>
//           <View>
//             {isDeleting && <ActivityIndicator size="small" />}
//             <Pressable
//               disabled={isUpdating || isDeleting}
//               onPress={() => handleDelete()}
//             >
//               <Text>delete</Text>
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     </SafeAreaView>
//   );
// };

// export default ProductDetails;

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//   },
//   listSection: {
//     flex: 1,
//   },
//   errorText: {
//     color: "#EF4444",
//     textAlign: "center",
//   },
//   container: {
//     flex: 1,
//     paddingHorizontal: 20,
//     paddingTop: 12,
//     paddingBottom: 25,
//     gap: 15,
//     justifyContent: "space-between",
//     alignItems: "center",
//     width: "100%",
//   },
//   productImg: {
//     borderRadius: 24,
//     width: 350,
//     height: 222,
//   },
//   productInfo: {
//     gap: 20,
//     width: "100%",
//   },
//   productMainInfo: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//     width: "100%",
//   },
//   productMainInfLeft: {
//     gap: 4,
//   },
//   productName: {
//     fontWeight: 600,
//     fontSize: 32,
//   },
//   productCategory: { fontWeight: 400, fontSize: 14 },
//   productQuantity: {
//     fontWeight: 500,
//     fontSize: 22,
//     borderRadius: 16,
//     padding: 12,
//     paddingHorizontal: 16,
//   },
//   productBottomInfo: {
//     padding: 16,
//     width: "100%",
//     borderRadius: 20,
//   },
//   productBottomInfoContent: {
//     flexDirection: "row",
//     width: "100%",
//     gap: 12,
//   },
// });
