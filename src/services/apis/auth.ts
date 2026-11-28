import {
  AuthResponse,
  LoginType,
  RegisterType,
  SessionTokens,
} from "@/types/auth";
import { deleteRefreshToken, saveRefreshToken } from "../tokenStorage";
import { instance } from "./api";

export function setToken(token: string): void {
  instance.defaults.headers.common.Authorization = `Bearer ${token}`;
}
export function clearToken(): void {
  instance.defaults.headers.common.Authorization = "";
}

export async function applySession(tokens: SessionTokens) {
  if (!tokens.access_token || !tokens.refresh_token) {
    throw new Error("Session tokens are missing");
  }

  await saveRefreshToken(tokens.refresh_token);
  setToken(tokens.access_token);
}

export async function apiRegisterUser(
  data: RegisterType,
): Promise<AuthResponse> {
  const response = await instance.post("/auth/v1/signup", {
    email: data.email,
    password: data.password,
    data: { name: (data as any).name || "User" },
  });
  const mappedResponse = {
    access_token: response.data.access_token,
    refresh_token: response.data.refresh_token,
    user: {
      user_id: response.data.user.identities[0].user_id,
      name: response.data.user.user_metadata?.name ?? null,
      email: response.data.user.email ?? null,
    },
  };
  await applySession(mappedResponse);
  return mappedResponse;
}

export async function apiLoginUser(data: LoginType): Promise<AuthResponse> {
  const response = await instance.post(
    "/auth/v1/token?grant_type=password",
    data,
  );
  console.log(response);
  const mappedResponse = {
    access_token: response.data.access_token,
    refresh_token: response.data.refresh_token,
    user: {
      user_id: response.data.user.identities[0].user_id,
      name: response.data.user.user_metadata?.name ?? null,
      email: response.data.user.email ?? null,
    },
  };

  await applySession(mappedResponse);
  return mappedResponse;
}

export async function apiLogoutUser(): Promise<void> {
  try {
    await instance.post("/auth/v1/logout");
  } catch (err) {
    console.log(err);
  }
  clearToken();
  await deleteRefreshToken();
}
export async function apiRefreshUser(
  refreshToken: string,
): Promise<AuthResponse> {
  const response = await instance.post(
    "/auth/v1/token?grant_type=refresh_token",
    { refresh_token: refreshToken },
  );
  const mappedResponse = {
    access_token: response.data.access_token,
    refresh_token: response.data.refresh_token,
    user: {
      user_id: response.data.user.identities[0].user_id,
      name: response.data.user.user_metadata?.name ?? null,
      email: response.data.user.email ?? null,
    },
  };
  await applySession(mappedResponse);

  return mappedResponse;
}
