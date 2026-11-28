import { InitialFiltersStateType } from "@/types/pantry";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialFiltersState: InitialFiltersStateType = {
  byStatus: "all",
  byCategory: "all",
  name: "",
};

const slice = createSlice({
  name: "filters",
  initialState: initialFiltersState,
  reducers: {
    filterByStatus(
      state,
      action: PayloadAction<"all" | "expired" | "expiring" | "low-stock">,
    ) {
      state.byStatus = action.payload;
    },
    filterByCategory(
      state,
      action: PayloadAction<
        | "all"
        | "other"
        | "dairy"
        | "meat"
        | "cereals"
        | "produce"
        | "fish"
        | "vegetables"
        | "fruits"
        | "legumes"
        | "bakery"
        | "canned"
        | "drinks"
        | "sauces-spices"
        | "snacks-sweets"
      >,
    ) {
      state.byCategory = action.payload;
    },
    setNameFilter(state, action) {
      state.name = action.payload;
    },
  },
});
export const { filterByStatus, filterByCategory, setNameFilter } =
  slice.actions;
export const filtersReducer = slice.reducer;
