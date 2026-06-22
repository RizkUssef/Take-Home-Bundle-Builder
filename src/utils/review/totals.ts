import type { ReviewData } from "@/types/review";
import { parsePrice } from "./parsePrice";

export const calculateTotals = (reviewData: ReviewData) => {
  let current = 0;
  let original = 0;
  (Object.keys(reviewData) as Array<keyof ReviewData>).forEach((cat) => {
    (reviewData[cat] as any[]).forEach((p: any) => {
      const price = parsePrice(p.price);
      const compare = parsePrice(p.compareAtPrice);
      const qty = p.quantity ?? 1;
      current += price * qty;
      original += (compare || price) * qty;
    });
  });
  return { current, original };
};

export default calculateTotals;
