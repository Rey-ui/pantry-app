//import { AnimatedSplashOverlay } from "@/components/animated-icon";
import { useAppDispatch, useAppSelector } from "@/hooks/redux-hooks";
import { refresh } from "@/redux/auth/operations";
import { selectIsLoggedIn, selectIsRefreshing } from "@/redux/auth/selectors";
import { store } from "@/redux/store";
import { Stack } from "expo-router";
import { useEffect } from "react";
import { Provider, useSelector } from "react-redux";
import { AppTheme } from "./AppTheme";

function RootNavigation() {
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector(selectIsLoggedIn);
  const isRefreshing = useSelector(selectIsRefreshing);
  useEffect(() => {
    dispatch(refresh());
  }, [dispatch]);
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={isRefreshing}>
        <Stack.Screen name="loading" />
      </Stack.Protected>

      <Stack.Protected guard={!isRefreshing && !isLoggedIn}>
        <Stack.Screen name="SignIn" />
        <Stack.Screen name="SignUp" />
      </Stack.Protected>

      <Stack.Protected guard={!isRefreshing && isLoggedIn}>
        <Stack.Screen name="(tabs)" />

        <Stack.Screen
          name="product/add"
          options={{
            headerShown: true,
            title: "Add Product",
            presentation: "modal",
          }}
        />

        <Stack.Screen
          name="product/[id]"
          options={{
            headerShown: true,
            title: "Product Details",
          }}
        />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <AppTheme>
        <RootNavigation />
      </AppTheme>
      {/* <AnimatedSplashOverlay /> */}
    </Provider>
  );
}
