import LoginForm from "@/components/pantry/LoginForm/LoginForm";
import { useTheme } from "@/hooks/use-theme";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignIn = () => {
  const colors = useTheme();

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <View
            style={[
              styles.loginHeaderCont,
              { backgroundColor: colors.background },
            ]}
          >
            <Text style={[styles.logo, { color: colors.text }]}>PANTRY</Text>
            <View style={styles.loginTitleCont}>
              <Text style={[styles.loginTitle, { color: colors.text }]}>
                Welcome back
              </Text>
              <Text
                style={[styles.loginTitleText, { color: colors.textSecondary }]}
              >
                Sign in to keep your kitchen in order.
              </Text>
            </View>
          </View>
          <LoginForm />
        </View>
        <Link
          href="/SignUp"
          style={[styles.loginLink, { color: colors.textSecondary }]}
        >
          Don't have an account?
          <Text style={{ color: colors.accent }}> Sign Up</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default SignIn;
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    flexDirection: "column",
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 25,
    gap: 16,
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  content: {
    flex: 1,
    gap: 28,
    alignItems: "flex-start",
    width: "100%",
  },
  loginHeaderCont: {
    gap: 28,
  },
  logo: {
    fontWeight: 400,
    fontSize: 12,
    lineHeight: 16.8,
  },
  loginTitleCont: {
    width: "100%",
    gap: 8,
  },
  loginTitle: {
    fontWeight: 600,
    fontSize: 28,
    // letterSpacing: `${-0.04}em`,
  },
  loginTitleText: {
    fontWeight: 400,
    fontSize: 16,
  },
  loginLink: {
    fontWeight: 400,
    fontSize: 14,
    lineHeight: 16.8,
  },
});
