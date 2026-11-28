import { AuthResponse, InitialAuthStateType } from "@/types/auth";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { loginUser, logoutUser, refresh, registerUser } from "./operations";

const initialState: InitialAuthStateType = {
  user: {
    user_id: "",
    name: "",
    email: "",
  },
  // refreshToken: null,
  // accessToken: null,
  isLoggedIn: false,
  isRefreshing: true,
};

const slice = createSlice({
  name: "auth",
  initialState: initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(
        registerUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          const { access_token, refresh_token } = action.payload;

          if (!access_token || !refresh_token) {
            state.isLoggedIn = false;
            return;
          }
          state.user = action.payload.user;
          // state.refreshToken = action.payload.refresh_token;
          // state.accessToken = action.payload.access_token;
          state.isLoggedIn = true;
        },
      )
      .addCase(
        loginUser.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          const { access_token, refresh_token } = action.payload;

          if (!access_token || !refresh_token) {
            state.isLoggedIn = false;
            return;
          }
          state.user = action.payload.user;
          // state.refreshToken = action.payload.refresh_token;
          // state.accessToken = action.payload.access_token;
          state.isLoggedIn = true;
        },
      )
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = { user_id: "", name: "", email: "" };
        // state.refreshToken = null;
        // state.accessToken = null;
        state.isLoggedIn = false;
      })
      .addCase(refresh.pending, (state) => {
        state.isRefreshing = true;
      })
      .addCase(
        refresh.fulfilled,
        (state, action: PayloadAction<AuthResponse>) => {
          state.isRefreshing = false;
          state.user = action.payload.user;
          // state.refreshToken = action.payload.refresh_token;
          // state.accessToken = action.payload.access_token;
          state.isLoggedIn = true;
        },
      )
      .addCase(refresh.rejected, (state) => {
        state.isRefreshing = false;
      });
  },
});
export const authReducer = slice.reducer;
