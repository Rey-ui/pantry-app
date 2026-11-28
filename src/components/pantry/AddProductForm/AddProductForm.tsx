import { CATEGORIES } from "@/constants/constants";
import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { selectUserId } from "@/redux/auth/selectors";
import { addProduct } from "@/redux/products/operations";
import { apiGetProductByBarcode } from "@/services/apis/openFoodFacts";
import { apiUploadProductImage } from "@/services/apis/storage";
import { ProductFormValues, Unit } from "@/types/pantry";
import DateTimePicker from "@expo/ui/community/datetime-picker";
import { Feather } from "@expo/vector-icons";
import axios from "axios";
import { useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { Formik, FormikHelpers } from "formik";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Button,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSelector } from "react-redux";
import * as Yup from "yup";
import BarcodeScanner from "../BarcodeScanner/BarcodeScanner";
import { ImageAutoFetch } from "../ImageAutoFetch/ImageAutoFetch";

const UNITS: Unit[] = ["pcs", "g", "kg", "ml", "l"];

const numericField = (minimum: number) =>
  Yup.string()

    .test(
      "valid-number",
      `Must be a number greater than ${minimum === 0 ? "or equal to 0" : "0"}`,
      (value) => {
        if (!value?.trim()) return false;
        const number = Number(value.replace(",", "."));
        return (
          Number.isFinite(number) &&
          number >= minimum &&
          (minimum === 0 || number > 0)
        );
      },
    );

const Schema = Yup.object({
  name: Yup.string().trim().required("Enter product name"),
  quantity: numericField(0.01),
  category: Yup.string().oneOf(CATEGORIES).required("Choose a category"),
  min_quantity: numericField(0),
  unit: Yup.string().oneOf(UNITS).required(),
  expires_at: Yup.string()
    .nullable()
    .matches(/^\d{4}-\d{2}-\d{2}$/, {
      message: "Use YYYY-MM-DD",
      excludeEmptyString: true,
    }),
  barcode: Yup.string().max(64),
  image_url: Yup.string().url("Enter a valid image URL"),
});

const initialValues: ProductFormValues = {
  name: "",
  category: "other",
  quantity: "",
  unit: "pcs" as Unit,
  expires_at: null as string | null,
  min_quantity: "0",
  barcode: "",
  image_url: "",
};
type RegisterField = "name" | "quantity" | "min_quantity" | "category" | "date";
const AddProductForm = () => {
  const dispatch = useAppDispatch();
  const userId = useSelector(selectUserId);
  const colors = useTheme();
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const [isCustomImage, setIsCustomImage] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [focusedField, setFocusedField] = useState<RegisterField | null>(null);
  const [pickedImage, setPickedImage] =
    useState<ImagePicker.ImagePickerAsset | null>(null);

  const openScanner = async () => {
    try {
      const result = permission?.granted
        ? permission
        : await requestPermission();

      if (!result.granted) {
        Alert.alert(
          "Camera access denied",
          "Allow camera access in your device settings.",
          [
            { text: "Cancel", style: "cancel" },
            {
              text: "Settings",
              onPress: () => void Linking.openSettings(),
            },
          ],
        );
        return;
      }

      setScannerOpen(true);
    } catch {
      Alert.alert("Error", "Could not access the camera");
    }
  };

  const handleBarcodeScan = async (
    barcode: string,
    setFieldValue: FormikHelpers<ProductFormValues>["setFieldValue"],
    values: ProductFormValues,
  ) => {
    setScannerOpen(false);

    setIsLookingUp(true);
    setScanMessage(null);

    try {
      await setFieldValue("barcode", barcode, false);
      const result = await apiGetProductByBarcode(barcode);

      if (!result) {
        setScanMessage("Product not found.");
        return;
      }
      if (result.image_url && !pickedImage) {
        setIsCustomImage(true);
      }
      if (result.name && !values.name.trim()) {
        await setFieldValue("name", result.name, false);
      }
      if (result.image_url && !pickedImage) {
        await setFieldValue("image_url", result.image_url, false);
      }
    } catch (error) {
      setScanMessage("Could not load product information.");
      Alert.alert(
        "Network error",
        "Barcode scanned, but product lookup failed. You can enter the details manually.",
      );
    } finally {
      setIsLookingUp(false);
    }
  };

  const handlePickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }
      const image = result.assets[0];

      if (image.fileSize && image.fileSize > 5 * 1024 * 1024) {
        Alert.alert("Image too large", "Choose an image under 5 MB.");
        return;
      }

      setPickedImage(image);
      setIsCustomImage(true);
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("Error", "Could not select an image.");
    }
  };

  const handleSubmit = async (values: ProductFormValues) => {
    try {
      let imageUrl = values.image_url || null;

      if (pickedImage) {
        if (!userId) {
          throw new Error("User is not authenticated");
        }
        imageUrl = await apiUploadProductImage(pickedImage, userId);
      }
      await dispatch(
        addProduct({
          name: values.name.trim(),
          category: values.category,
          quantity: Number(values.quantity.replace(",", ".")),
          unit: values.unit,
          min_quantity: Number(values.min_quantity.replace(",", ".")),
          expires_at: values.expires_at || null,
          barcode: values.barcode || null,
          image_url: imageUrl,
        }),
      ).unwrap();

      router.back();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("Axios error:", {
          status: error.response?.status,
          data: error.response?.data,
          message: error.message,
        });
      } else {
        console.error("Save product error:", error);
      }

      Alert.alert("Error", "Could not add product");
    }
  };

  const inputStyle = (field: RegisterField) => [
    styles.formInput,
    {
      color: colors.textSecondary,
      borderColor: focusedField === field ? colors.borderFocus : colors.border,
      backgroundColor: colors.backgroundElement,
    },
  ];
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={Schema}
      onSubmit={handleSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
        isSubmitting,
        setFieldValue,
      }) => (
        <>
          <ScrollView
            style={{ flex: 1, width: "100%" }}
            contentContainerStyle={{
              padding: 24,
              gap: 20,
              width: "100%",
              paddingBottom: 48,
            }}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.formContentContainer}>
              <View style={styles.imageContentContainer}>
                {/* style={[styles.inventoryAddBtn, { backgroundColor: colors.accent }]} */}
                <View style={styles.imageContainer}>
                  {isLookingUp && <ActivityIndicator size="small" />}
                  {scanMessage && <Text>{scanMessage}</Text>}
                  <Pressable
                    style={styles.imageBtn}
                    onPress={() => void handlePickImage()}
                  >
                    {pickedImage?.uri || values.image_url ? (
                      <Image
                        source={{
                          uri: pickedImage?.uri || values.image_url,
                        }}
                        style={{
                          width: "100%",
                          height: 200,
                          marginBottom: 12,
                          borderRadius: 12,
                        }}
                        resizeMode="cover"
                        onError={(event) => {
                          console.log("Image error:", event.nativeEvent.error);
                        }}
                      />
                    ) : (
                      <View
                        style={[
                          styles.imageAlterTextCont,
                          { backgroundColor: colors.backgroundElement },
                        ]}
                      >
                        <Feather
                          name="camera"
                          size={28}
                          s
                          style={[{ color: colors.text }]}
                        />
                        <View style={styles.imageAlterText}>
                          <Text
                            style={[
                              styles.imageAlterTextTitle,
                              { color: colors.text },
                            ]}
                          >
                            Add photo
                          </Text>
                          <Text
                            style={[
                              styles.imageAlterTextSub,
                              { color: colors.textSecondary },
                            ]}
                          >
                            A little easier to find later.
                          </Text>
                        </View>
                      </View>
                    )}
                  </Pressable>
                </View>

                {pickedImage && (
                  <View style={styles.imageBtns}>
                    <Button
                      title="Change photo"
                      onPress={() => void handlePickImage()}
                    />

                    <Button
                      title="delete photo"
                      onPress={() => {
                        setPickedImage(null);
                        void setFieldValue("image_url", "", false);
                        setIsCustomImage(false);
                      }}
                    />
                  </View>
                )}
              </View>
              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Product name
                </Text>
                <TextInput
                  style={inputStyle("name")}
                  value={values.name}
                  placeholderTextColor={colors.textSecondary}
                  onChangeText={handleChange("name")}
                  onFocus={() => {
                    setFocusedField("name");
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    handleBlur("name")(e);
                  }}
                  placeholder="Milk"
                />
                {touched.name && errors.name && (
                  <Text style={{ color: "red" }}>{errors.name}</Text>
                )}
              </View>

              <ImageAutoFetch isCustomImage={isCustomImage} />
              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Category
                </Text>
                <View style={styles.cont}>
                  <Pressable
                    style={inputStyle("category")}
                    onPress={() => setIsPopUpOpen(!isPopUpOpen)}
                  >
                    <Text
                      style={[
                        styles.labelText,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {values.category || "Select category"}
                    </Text>
                  </Pressable>
                  {isPopUpOpen && (
                    <ScrollView
                      style={styles.dropdown}
                      contentContainerStyle={styles.dropdownContent}
                      nestedScrollEnabled={true}
                    >
                      {CATEGORIES.map((item) => (
                        <Pressable
                          key={item}
                          style={styles.dropdownItem}
                          onPress={() => {
                            setFieldValue("category", item);
                            setIsPopUpOpen(false);
                          }}
                        >
                          <Text
                            style={{
                              fontWeight:
                                values.category === item ? "bold" : "normal",
                            }}
                          >
                            {item}
                          </Text>
                        </Pressable>
                      ))}
                    </ScrollView>
                  )}
                </View>
              </View>
              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Quantity
                </Text>
                <TextInput
                  style={inputStyle("quantity")}
                  value={values.quantity}
                  onChangeText={handleChange("quantity")}
                  placeholderTextColor={colors.textSecondary}
                  onFocus={() => {
                    setFocusedField("quantity");
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    handleBlur("quantity")(e);
                  }}
                  keyboardType="decimal-pad"
                  placeholder="1.5"
                />
                {touched.quantity && errors.quantity && (
                  <Text style={{ color: "red" }}>{errors.quantity}</Text>
                )}
              </View>

              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Unit
                </Text>
                <View
                  style={{ flexDirection: "row", gap: 8, flexWrap: "wrap" }}
                >
                  {UNITS.map((unit) => (
                    <Pressable
                      key={unit}
                      onPress={() => void setFieldValue("unit", unit)}
                      style={{
                        padding: 12,
                        borderRadius: 10,
                        backgroundColor:
                          values.unit === unit ? "#4F8A65" : "#E5E7EB",
                      }}
                    >
                      <Text
                        style={{
                          color: values.unit === unit ? "white" : "#111827",
                        }}
                      >
                        {unit}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Expiration date
                </Text>
                <Pressable
                  style={inputStyle("date")}
                  onPress={() => setShowDatePicker(true)}
                >
                  <Text
                    style={[styles.labelText, { color: colors.textSecondary }]}
                  >
                    {values.expires_at ?? "Select expiration date"}
                  </Text>
                </Pressable>

                {showDatePicker && (
                  <DateTimePicker
                    value={
                      values.expires_at
                        ? new Date(`${values.expires_at}T12:00:00`)
                        : new Date()
                    }
                    mode="date"
                    presentation="dialog"
                    minimumDate={new Date()}
                    onValueChange={(_, date) => {
                      setShowDatePicker(false);
                      if (!date) return;
                      const year = date.getFullYear();
                      const month = String(date.getMonth() + 1).padStart(
                        2,
                        "0",
                      );
                      const day = String(date.getDate()).padStart(2, "0");

                      void setFieldValue(
                        "expires_at",
                        `${year}-${month}-${day}`,
                      );
                    }}
                    onDismiss={() => setShowDatePicker(false)}
                  />
                )}
              </View>
              <View style={styles.formLabel}>
                <Text style={[styles.labelText, { color: colors.text }]}>
                  Min Quantity
                </Text>
                <TextInput
                  style={inputStyle("min_quantity")}
                  value={values.min_quantity}
                  placeholderTextColor={colors.textSecondary}
                  onChangeText={handleChange("min_quantity")}
                  onFocus={() => {
                    setFocusedField("min_quantity");
                  }}
                  onBlur={(e) => {
                    setFocusedField(null);
                    handleBlur("min_quantity")(e);
                  }}
                  keyboardType="decimal-pad"
                  placeholder="2.5"
                />
                {touched.min_quantity && errors.min_quantity && (
                  <Text style={{ color: "red" }}>{errors.min_quantity}</Text>
                )}
              </View>
            </View>
            <View>
              <Pressable
                style={[
                  styles.submitBtn,
                  { backgroundColor: colors.backgroundElement },
                ]}
                onPress={() => void openScanner()}
                disabled={isLookingUp}
              >
                <Text style={[styles.submitBtnText, { color: colors.danger }]}>
                  Scan Barcode
                </Text>
              </Pressable>
              <Pressable
                style={[styles.submitBtn, { backgroundColor: colors.accent }]}
                onPress={() => void handleSubmit()}
                disabled={isSubmitting}
              >
                <Text
                  style={[styles.submitBtnText, { color: colors.textInverse }]}
                >
                  Save Product
                </Text>
              </Pressable>
            </View>
          </ScrollView>
          {scannerOpen && (
            <BarcodeScanner
              onClose={() => setScannerOpen(false)}
              onScanned={(barcode) => {
                void handleBarcodeScan(barcode, setFieldValue, values);
              }}
            />
          )}
        </>
      )}
    </Formik>
  );
};

export default AddProductForm;

const styles = StyleSheet.create({
  cont: {
    position: "relative",
    flex: 1,
    width: "100%",
  },
  selectButton: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
  },
  dropdown: {
    maxHeight: 180, // Сделали чуть выше, чтобы помещалось 4-5 пунктов
    backgroundColor: "#E5E7EB",
    width: "100%",
    position: "absolute",
    top: 30,
    zIndex: 1000,
    borderRadius: 8,
  },
  dropdownContent: {
    padding: 10, // Отступы внутри скролла задаем ТОЛЬКО здесь
    gap: 8,
    width: "100%",
  },
  dropdownItem: {
    paddingVertical: 6,
  },
  formContentContainer: {
    gap: 16,
    width: "100%",
  },
  imageContentContainer: {
    width: "100%",
  },
  imageContainer: {
    width: "100%",
  },
  imageBtn: {},
  imageAlterTextCont: {
    width: "100%",
    height: 120,
    justifyContent: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    borderRadius: 20,
  },
  imageAlterText: {
    gap: 4,
  },
  imageAlterTextTitle: {
    fontWeight: 600,
    fontSize: 14,
  },
  imageAlterTextSub: {
    fontWeight: 400,
    fontSize: 12,
  },
  imageBtns: {
    flexDirection: "row",
    gap: 10,
    width: "100%",
  },
  formLabel: {
    width: "100%",
    position: "relative",
    gap: 8,
  },
  labelText: {
    fontWeight: 500,
    fontSize: 14,
    lineHeight: 16.8,
  },
  formInput: {
    borderRadius: 16,
    fontSize: 14,
    padding: 16,
    width: "100%",
    borderWidth: 1,
    height: 52,
  },
  submitBtn: {
    paddingBottom: 16,
    paddingTop: 16,
    borderRadius: 16,
    marginTop: 10,
  },
  submitBtnText: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
    textAlign: "center",
  },
});
