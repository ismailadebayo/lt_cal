export const NISAB = Number(process.env.NEXT_PUBLIC_NISAB);
export const NISAB_DATE = process.env.NEXT_PUBLIC_NISAB_DATE!;
export const NISAB_SOURCE = process.env.NEXT_PUBLIC_NISAB_SOURCE!;

const configuredNumber = (value: string | undefined, fallback: number) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const HAJJ_BASIC_PRICE = configuredNumber(
  process.env.NEXT_PUBLIC_HAJJ_BASIC_PRICE,
  8500000,
);
export const HAJJ_INTERMEDIATE_PRICE = configuredNumber(
  process.env.NEXT_PUBLIC_HAJJ_INTERMEDIATE_PRICE,
  10000000,
);
export const HAJJ_PREMIUM_PRICE = configuredNumber(
  process.env.NEXT_PUBLIC_HAJJ_PREMIUM_PRICE,
  12000000,
);
