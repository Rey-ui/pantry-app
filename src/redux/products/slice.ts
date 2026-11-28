import { InitialProductsStateType, PantryItem } from "@/types/pantry";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { logoutUser } from "../auth/operations";
import {
  addProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "./operations";

const initialProductsState: InitialProductsStateType = {
  items: [],
  loading: false,
  error: null,
  theme: "light",
};
const handlePending = (state: InitialProductsStateType) => {
  state.loading = true;
  state.error = null;
};
const handleRejected = (
  state: InitialProductsStateType,
  action: PayloadAction<unknown>,
) => {
  state.loading = false;
  state.error = action.payload as string;
};
const slice = createSlice({
  name: "products",
  initialState: initialProductsState,
  reducers: {
    changeTheme(state, action: PayloadAction<"light" | "dark">) {
      state.theme = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, handlePending)
      .addCase(
        getProducts.fulfilled,
        (state, action: PayloadAction<PantryItem[]>) => {
          state.items = action.payload;
          state.loading = false;
          state.error = null;
        },
      )
      .addCase(getProducts.rejected, handleRejected)
      .addCase(addProduct.pending, handlePending)
      .addCase(
        addProduct.fulfilled,
        (state, action: PayloadAction<PantryItem>) => {
          state.items.push(action.payload);
          state.loading = false;
          state.error = null;
        },
      )
      .addCase(addProduct.rejected, handleRejected)
      .addCase(deleteProduct.pending, handlePending)
      .addCase(
        deleteProduct.fulfilled,
        (state, action: PayloadAction<string>) => {
          state.items = state.items.filter(
            (item) => item.id !== action.payload,
          );
          state.loading = false;
          state.error = null;
        },
      )
      .addCase(deleteProduct.rejected, handleRejected)
      .addCase(updateProduct.pending, handlePending)
      .addCase(
        updateProduct.fulfilled,
        (state, action: PayloadAction<PantryItem>) => {
          const index = state.items.findIndex(
            (item) => item.id === action.payload.id,
          );
          if (index !== -1) {
            state.items[index] = action.payload;
          }
          state.loading = false;
          state.error = null;
        },
      )
      .addCase(updateProduct.rejected, handleRejected)
      .addCase(logoutUser.fulfilled, (state) => {
        state.items = [];
        state.loading = false;
        state.error = null;
      });
  },
});

export const { changeTheme } = slice.actions;
export const productsReducer = slice.reducer;
