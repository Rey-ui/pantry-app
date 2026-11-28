import RegisterForm from "@/components/pantry/RegisterForm/RegisterForm";
import { useTheme } from "@/hooks/use-theme";
import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SignUp = () => {
  const colors = useTheme();

  return (
    <SafeAreaView
      style={[styles.screen, { backgroundColor: colors.background }]}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styles.content, { backgroundColor: colors.background }]}>
          <View
            style={[
              styles.registerHeaderCont,
              { backgroundColor: colors.background },
            ]}
          >
            <Text style={[styles.logo, { color: colors.text }]}>PANTRY</Text>
            <View style={styles.registerTitleCont}>
              <Text style={[styles.registerTitle, { color: colors.text }]}>
                Create account
              </Text>
              <Text
                style={[
                  styles.registerTitleText,
                  { color: colors.textSecondary },
                ]}
              >
                A little order for your everyday kitchen.
              </Text>
            </View>
          </View>
          <RegisterForm />
        </View>
        <Link
          href="/SignIn"
          style={[styles.registerLink, { color: colors.textSecondary }]}
        >
          Already have an account?
          <Text style={{ color: colors.accent }}> Sign In</Text>
        </Link>
      </View>
    </SafeAreaView>
  );
};

export default SignUp;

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
  registerHeaderCont: {
    gap: 28,
  },
  logo: {
    fontWeight: 400,
    fontSize: 12,
    lineHeight: 16.8,
  },
  registerTitleCont: {
    width: "100%",
    gap: 8,
  },
  registerTitle: {
    fontWeight: 600,
    fontSize: 28,
    // letterSpacing: `${-0.04}em`,
  },
  registerTitleText: {
    fontWeight: 400,
    fontSize: 16,
  },
  registerLink: {
    fontWeight: 400,
    fontSize: 14,
    lineHeight: 16.8,
  },
});
