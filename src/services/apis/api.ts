import axios from "axios";

export const instance = axios.create({
  baseURL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  headers: {
    apikey: process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    "Content-Type": "application/json",
  },
});
