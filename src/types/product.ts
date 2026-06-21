import type { Variant } from "./variant";

export type Product = {
  id: string;
  name: string;
  description: string;
  learnMoreUrl: string;
  badge: string;
  image: string;
  compareAtPrice: number | null;
  price: number;
  variants: Variant[];
  defaultVariant: string;
  initialQty: Record<string, number | undefined>;
};