import {
  apiAddProduct,
  apiDeleteProduct,
  apiGetProducts,
  apiUpdateProduct,
} from "@/services/apis/pantry";
import { PantryItem, RequestPantryItem } from "@/types/pantry";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const addProduct = createAsyncThunk<PantryItem, RequestPantryItem>(
  "products/addProduct",
  async (data, thunkAPI) => {
    try {
      const response = await apiAddProduct(data);

      return response;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }
      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
export const getProducts = createAsyncThunk<PantryItem[]>(
  "products/getProducts",
  async (_, thunkAPI) => {
    try {
      const response = await apiGetProducts();
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }
      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
export const deleteProduct = createAsyncThunk<string, string>(
  "products/deleteProduct",
  async (id, thunkAPI) => {
    try {
      await apiDeleteProduct(id);
      return id;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }
      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
export const updateProduct = createAsyncThunk<PantryItem, PantryItem>(
  "products/updateProduct",
  async (data, thunkAPI) => {
    try {
      const response = await apiUpdateProduct(data);
      return response;
    } catch (error) {
      if (error instanceof Error) {
        return thunkAPI.rejectWithValue(error.message);
      }
      return thunkAPI.rejectWithValue("Unknown error");
    }
  },
);
