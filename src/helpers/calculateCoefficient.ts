export const calculateCoefficient = (unit: string | null): number | null => {
  if (!unit) return null;
  if (unit === "pcs") return 1;
  return unit === "g" || unit === "ml" ? 1 : 0.1;
};
