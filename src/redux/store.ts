import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./auth/slice";
import { filtersReducer } from "./filters/slice";
import { productsReducer } from "./products/slice";
import { uiReducer } from "./ui/slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    filters: filtersReducer,
    ui: uiReducer,
  },
});

export type AppStore = typeof store;

export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = typeof store.dispatch;
