export const CATEGORIES = [
  "other",
  "dairy",
  "meat",
  "cereals",
  "produce",
  "fish",
  "vegetables",
  "fruits",
  "legumes",
  "bakery",
  "canned",
  "drinks",
  "sauces-spices",
  "snacks-sweets",
] as const;

export const FILTER_CATEGORIES = ["all", ...CATEGORIES] as const;

export const STAUS = ["all", "expired", "expiring", "low-stock"] as const;

export const FILTER_STAUS = [...STAUS] as const;
