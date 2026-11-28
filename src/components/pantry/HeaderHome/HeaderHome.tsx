import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { useTheme } from "@/hooks/use-theme";
import { logoutUser } from "@/redux/auth/operations";
import { selectName } from "@/redux/auth/selectors";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";

const HeaderHome = () => {
  const dispatch = useAppDispatch();
  const userName = useAppSelector(selectName);
  const colors = useTheme();
  return (
    <View style={[styles.header, { backgroundColor: colors.background }]}>
      <View style={styles.headerGreets}>
        <Text style={[styles.headerGreetsLogo, { color: colors.text }]}>
          PANTRY
        </Text>
        <Text
          numberOfLines={2}
          ellipsizeMode="tail"
          style={[styles.headerGreetsText, { color: colors.text }]}
        >
          Hello, {userName ? <Text>{userName}</Text> : <Text>User</Text>}
        </Text>
      </View>
      <View style={styles.headerMenu}>
        <ThemeToggle />
        <Pressable
          style={[
            styles.headerMenuBtn,
            {
              borderColor: colors.border,
              backgroundColor: colors.backgroundElement,
            },
          ]}
          onPress={() => dispatch(logoutUser())}
        >
          <Text
            style={[
              styles.headerMenuText,
              {
                color: colors.danger,
              },
            ]}
          >
            Logout
          </Text>
        </Pressable>
      </View>
    </View>
  );
};

export default HeaderHome;

const styles = StyleSheet.create({
  header: {
    paddingTop: 8,
    width: "100%",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  headerGreets: {
    gap: 2,
    maxWidth: "50%",
  },
  headerGreetsLogo: {
    fontWeight: 600,
    fontSize: 11,
    lineHeight: 15.4,
  },
  headerGreetsText: {
    fontWeight: 500,
    fontSize: 14,
    lineHeight: 19.6,
  },
  headerMenu: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  headerMenuBtn: {
    borderRadius: 16,
    padding: 22,
    paddingBottom: 12,
    paddingTop: 12,
    borderWidth: 1,
    //height: 52,
  },
  headerMenuText: {
    fontWeight: 600,
    fontSize: 14,
    lineHeight: 19.6,
  },
});
