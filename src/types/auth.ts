export interface User {
  user_id: string;
  name: string | null;
  email: string | null;
}

export interface RegisterType {
  name: string;
  email: string;
  password: string;
}
export interface LoginType {
  email: string;
  password: string;
}
export interface AuthResponse {
  user: User;
  access_token: string | null;
  refresh_token: string | null;
}
export interface InitialAuthStateType {
  user: User | null;
  // refreshToken: string | null;
  // accessToken: string | null;
  isLoggedIn: boolean;
  isRefreshing: boolean;
}
export interface SessionTokens {
  access_token: string | null;
  refresh_token: string | null;
}
