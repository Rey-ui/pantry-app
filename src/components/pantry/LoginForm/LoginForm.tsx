import { useAppDispatch } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { loginUser } from "@/redux/auth/operations";
import { Formik, type FormikHelpers } from "formik";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import * as Yup from "yup";

interface LoginValuesType {
  email: string;
  password: string;
}

const LoginSchema = Yup.object().shape({
  email: Yup.string().email("Must be a valid email!").required("Required!"),
  password: Yup.string()
    .required("Required!")
    .min(6, "Too Short!")
    .max(50, "Too Long!"),
});
const initialValues = {
  email: "",
  password: "",
};
type RegisterField = "name" | "email" | "password";
const LoginForm = () => {
  const dispatch = useAppDispatch();
  const colors = useTheme();
  const [focusedField, setFocusedField] = useState<RegisterField | null>(null);

  const onSubmit = async (
    values: LoginValuesType,
    { resetForm }: FormikHelpers<LoginValuesType>,
  ) => {
    await dispatch(loginUser(values)).unwrap();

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
      validationSchema={LoginSchema}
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
              Continue
            </Text>
          </Pressable>
        </View>
      )}
    </Formik>
  );
};

export default LoginForm;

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
