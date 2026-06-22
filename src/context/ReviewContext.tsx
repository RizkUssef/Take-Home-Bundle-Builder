import React, { createContext, useState } from "react";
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
  saveReview: () => void;
};

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const ReviewProvider = ({ children }: { children: React.ReactNode }) => {
  const STORAGE_KEY = "bundle_builder_saved";

  const loadInitial = (): ReviewData => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ReviewData;
    } catch (e) {
      // ignore
    }
    return (initialData as any)["review-products"];
  };

  const [reviewData, setReviewData] = useState<ReviewData>(loadInitial);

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

  const saveReview = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(reviewData));
    } catch (e) {
      // ignore
    }
  };

  // optional: keep saved copy in storage when reviewData changes is not automatic
  // We keep save explicit (via saveReview) to match UX: user clicks Save to persist.

  return (
    <ReviewContext.Provider
      value={{ reviewData, toggleProduct, updateQuantity, getTotals, saveReview }}
    >
      {children}
    </ReviewContext.Provider>
  );
};

export default ReviewContext;
