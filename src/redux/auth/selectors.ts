import { RootState } from "../store";

export const selectIsLoggedIn = (state: RootState) => state.auth.isLoggedIn;
export const selectIsRefreshing = (state: RootState) => state.auth.isRefreshing;
export const selectName = (state: RootState) => state.auth.user?.name;
export const selectUserId = (state: RootState) => state.auth.user?.user_id;
