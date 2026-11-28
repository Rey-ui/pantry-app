export type Unit = "pcs" | "g" | "kg" | "ml" | "l";

export interface PantryItem {
  id: string;
  user_id: string;
  created_at: string;
  name: string;
  category: string;
  quantity: number;
  unit: Unit;
  min_quantity: number;
  expires_at: string | null;
  barcode?: string | null;
  image_url: string | null;
}
export type RequestPantryItem = Omit<
  PantryItem,
  "id" | "user_id" | "created_at"
>;
export interface InitialProductsStateType {
  items: PantryItem[];
  loading: boolean;
  error: null | string;
  theme: "light" | "dark";
}
export interface ProductFormValues {
  name: string;
  category: string;
  quantity: string;
  unit: Unit;
  min_quantity: string;
  expires_at: string | null;
  barcode: string;
  image_url: string;
}
export interface InitialFiltersStateType {
  name: string;
  byStatus: "all" | "expired" | "expiring" | "low-stock";
  byCategory:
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
    | "snacks-sweets";
}

export interface ScannedProduct {
  barcode: string;
  name: string | null;
  image_url: string | null;
  packageSize: string | null;
}
