import { PantryItem, RequestPantryItem } from "@/types/pantry";
import { instance } from "./api";

export async function apiGetProducts(): Promise<PantryItem[]> {
  const response = await instance.get("/rest/v1/pantry_items");

  return response.data;
}
export async function apiAddProduct(
  data: RequestPantryItem,
): Promise<PantryItem> {
  const response = await instance.post("/rest/v1/pantry_items", data, {
    headers: { Prefer: "return=representation" },
  });
  return response.data[0];
}
export async function apiDeleteProduct(productId: string): Promise<void> {
  await instance.delete(`/rest/v1/pantry_items?id=eq.${productId}`);
}
export async function apiUpdateProduct(data: PantryItem): Promise<PantryItem> {
  const response = await instance.patch(
    `/rest/v1/pantry_items?id=eq.${data.id}`,
    data,
    {
      headers: { Prefer: "return=representation" },
    },
  );
  return response.data[0];
}
// export async function apiClearAllNotes(userId: string): Promise<void> {
//   await instance.delete(`/rest/v1/notes?user_id=eq.${userId}`);
// }
