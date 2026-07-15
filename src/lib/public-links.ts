const normalizeUrl = (value: string | undefined): string | null => {
  const normalized = value?.trim().replace(/\/+$/, "");
  return normalized || null;
};

export const marketplaceUrl = normalizeUrl(process.env.NEXT_PUBLIC_MARKETPLACE_URL);
export const marketplaceEnabled =
  process.env.NEXT_PUBLIC_MARKETPLACE_ENABLED === "true" && marketplaceUrl !== null;

export const statsUrl = normalizeUrl(process.env.NEXT_PUBLIC_STATS_URL);
export const statsEnabled = process.env.NEXT_PUBLIC_STATS_ENABLED === "true" && statsUrl !== null;

export const explorerUrl = normalizeUrl(process.env.NEXT_PUBLIC_EXPLORER_URL);
