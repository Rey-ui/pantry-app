import { RootState } from "../store";

export const selectFilterByStatus = (state: RootState) =>
  state.filters.byStatus;
export const selectFilterByCategory = (state: RootState) =>
  state.filters.byCategory;
export const selectFilterByName = (state: RootState) => state.filters.name;
