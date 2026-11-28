export const getDaysLeft = (expiresAt: string | null): number | null => {
  if (!expiresAt) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = expiresAt.split("-").map(Number);
  const expDate = new Date(year, month - 1, day);
  expDate.setHours(0, 0, 0, 0);

  const diffTime = expDate.getTime() - today.getTime();
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
};
