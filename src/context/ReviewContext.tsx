import React, { createContext, useContext, useState } from "react";
import initialData from "@/data/review.json";
import type { ReviewData } from "@/types/review";
import { calculateTotals, toggleInList } from "@/utils/review";

type ReviewContextType = {
  reviewData: ReviewData;
  toggleProduct: (
    category: keyof ReviewData,
    product: any,
    quantity?: number,
  ) => void;
  updateQuantity: (
    category: keyof ReviewData,
    id: string,
    quantity: number,
  ) => void;
  getTotals: () => { current: number; original: number };
};

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider = ({ children }: { children: React.ReactNode }) => {
  const [reviewData, setReviewData] = useState<ReviewData>(
    (initialData as any)["review-products"],
  );

  const toggleProduct = (
    category: keyof ReviewData,
    product: any,
    quantity = 1,
  ) => {
    setReviewData(
      (prev) =>
        ({
          ...prev,
          [category]: toggleInList(prev[category] as any[], product, quantity),
        }) as ReviewData,
    );
  };

  const updateQuantity = (
    category: keyof ReviewData,
    id: string,
    quantity: number,
  ) => {
    setReviewData((prev) => {
      const list = (prev[category] as any).map((p: any) =>
        p.id === id ? { ...p, quantity } : p,
      );
      return { ...prev, [category]: list } as ReviewData;
    });
  };

  const getTotals = () => calculateTotals(reviewData);

  return (
    <ReviewContext.Provider
      value={{ reviewData, toggleProduct, updateQuantity, getTotals }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

export default ReviewContext;
