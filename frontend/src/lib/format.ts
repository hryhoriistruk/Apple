const uah = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 0 });

/** 45999 -> "45 999 ₴". Prices come from the API as decimal strings/numbers in UAH. */
export const formatUAH = (value: number | string): string =>
  `${uah.format(Number(value))} ₴`;

export const discountPercent = (price: number, oldPrice?: number | null): number | null =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : null;
