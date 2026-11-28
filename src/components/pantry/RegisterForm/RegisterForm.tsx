import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { registerUser } from "@/redux/auth/operations";
import { Formik, type FormikHelpers } from "formik";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import * as Yup from "yup";

interface RegisterValuesType {
  name: string;
  email: string;
  password: string;
}

const RegisterSchema = Yup.object().shape({
  name: Yup.string()
    .min(2, "Too Short!")
    .max(50, "Too Long!")
    .required("Required!"),
  email: Yup.string().email("Must be a valid email!").required("Required!"),
  password: Yup.string()
    .required("Required!")
    .min(6, "Too Short!")
    .max(50, "Too Long!"),
});
const initialValues = {
  name: "",
  email: "",
  password: "",
};
type RegisterField = "name" | "email" | "password";

const RegisterForm = () => {
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const [focusedField, setFocusedField] = useState<RegisterField | null>(null);
  // const [isVisiblePassword, setIsVisiblePassword] = useState<boolean>(false);
  const onSubmit = async (
    values: RegisterValuesType,
    { resetForm }: FormikHelpers<RegisterValuesType>,
  ) => {
    await dispatch(registerUser(values)).unwrap();

    resetForm();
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
      validationSchema={RegisterSchema}
      onSubmit={onSubmit}
    >
      {({
        handleChange,
        handleBlur,
        handleSubmit,
        values,
        errors,
        touched,
      }) => (
        <View style={styles.form}>
          <View style={styles.formLabel}>
            <Text style={[styles.labelText, { color: colors.text }]}>Name</Text>
            <TextInput
              style={inputStyle("name")}
              placeholderTextColor={colors.textSecondary}
              textContentType="name"
              placeholder="Enter your name"
              onChangeText={handleChange("name")}
              onFocus={() => {
                setFocusedField("name");
              }}
              onBlur={(e) => {
                setFocusedField(null);
                handleBlur("name")(e);
              }}
              // onBlur={handleBlur("name")}
              value={values.name}
            />
            {touched.name && errors.name && (
              <Text style={styles.errorText}>{errors.name}</Text>
            )}
          </View>
          <View style={styles.formLabel}>
            <Text style={[styles.labelText, { color: colors.text }]}>
              Email
            </Text>
            <TextInput
              style={inputStyle("email")}
              placeholderTextColor={colors.textSecondary}
              keyboardType="email-address"
              textContentType="emailAddress"
              placeholder="example@email.com"
              onChangeText={handleChange("email")}
              onFocus={() => {
                setFocusedField("email");
              }}
              onBlur={(e) => {
                setFocusedField(null);
                handleBlur("email")(e);
              }}
              value={values.email}
            />
            {touched.email && errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>
          <View style={styles.formLabel}>
            <Text style={[styles.labelText, { color: colors.text }]}>
              Password
            </Text>
            <TextInput
              style={inputStyle("password")}
              placeholderTextColor={colors.textSecondary}
              secureTextEntry={true}
              textContentType="password"
              placeholder="At least 6 characters"
              onChangeText={handleChange("password")}
              onFocus={() => {
                setFocusedField("password");
              }}
              onBlur={(e) => {
                setFocusedField(null);
                handleBlur("password")(e);
              }}
              value={values.password}
            />
            {touched.password && errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          <Pressable
            style={[styles.submitBtn, { backgroundColor: colors.accent }]}
            onPress={() => handleSubmit()}
          >
            <Text style={[styles.submitBtnText, { color: colors.textInverse }]}>
              Create account
            </Text>
          </Pressable>
        </View>
      )}
    </Formik>
  );
};

export default RegisterForm;
const styles = StyleSheet.create({
  form: {
    flex: 1,
    gap: 16,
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
  errorText: {
    color: "red",
    position: "absolute",
    bottom: -16,
    fontSize: 11,
  },
  submitBtn: {
    paddingBottom: 16,
    paddingTop: 16,
    borderRadius: 16,
    marginTop: 25,
  },
  submitBtnText: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
    textAlign: "center",
  },
});
