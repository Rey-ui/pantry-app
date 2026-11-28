import { File } from "expo-file-system";
import type { ImagePickerAsset } from "expo-image-picker";
import { fetch } from "expo/fetch";
import { instance } from "./api";

const BUCKET = "pantry-images";

export async function apiUploadProductImage(
  image: ImagePickerAsset,
  userId: string,
): Promise<string> {
  const baseURL = instance.defaults.baseURL?.replace(/\/$/, "");

  const authorization = instance.defaults.headers.common.Authorization;

  const apiKey = instance.defaults.headers.apikey; //instance.defaults.headers.common.Authorization

  if (
    !baseURL ||
    typeof authorization !== "string" ||
    !authorization.startsWith("Bearer ") ||
    typeof apiKey !== "string"
  ) {
    throw new Error("Missing Supabase configuration or session");
  }

  const mimeType = image.mimeType || "image/jpeg";

  const extensions: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const extension = extensions[mimeType];

  if (!extension) {
    throw new Error("Unsupported image format");
  }

  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.${extension}`;

  const path = `${userId}/${fileName}`;

  const file = new File(image.uri);

  const response = await fetch(
    `${baseURL}/storage/v1/object/${BUCKET}/${path}`,
    {
      method: "POST",
      headers: {
        apikey: apiKey,
        Authorization: authorization,
        "Content-Type": mimeType,
      },
      body: file,
    },
  );

  if (!response.ok) {
    throw new Error(
      `Image upload failed: ${response.status} ${await response.text()}`,
    );
  }

  return `${baseURL}/storage/v1/object/public/${BUCKET}/${path}`;
}
