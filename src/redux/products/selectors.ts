import { getDaysLeft } from "@/helpers/currentDate";
import { createSelector } from "@reduxjs/toolkit";
import {
  selectFilterByCategory,
  selectFilterByName,
  selectFilterByStatus,
} from "../filters/selectors";
import { RootState } from "../store";

export const selectedProducts = (state: RootState) => state.products.items;
export const selectLoading = (state: RootState) => state.products.loading;
export const selectError = (state: RootState) => state.products.error;
export const selectFiltredProducts = createSelector(
  [
    selectedProducts,
    selectFilterByName,
    selectFilterByStatus,
    selectFilterByCategory,
  ],
  (products, ByName, status, category) => {
    return products
      .filter((product) => {
        return product.name.toLowerCase().includes(ByName.toLowerCase());
      })
      .filter((product) => {
        const daysLeft = getDaysLeft(product.expires_at);

        const matchesCategory =
          category === "all" || product.category === category;
        const matchesStatus =
          status === "all" ||
          (status === "expired" && daysLeft !== null && daysLeft < 0) ||
          (status === "expiring" &&
            daysLeft !== null &&
            daysLeft >= 0 &&
            daysLeft <= 3) ||
          (status === "low-stock" &&
            product.min_quantity > 0 &&
            product.quantity <= product.min_quantity);

        return matchesCategory && matchesStatus;
      });
  },
);
