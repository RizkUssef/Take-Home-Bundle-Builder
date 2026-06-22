import ReviewContext from "@/context/ReviewContext";
import { useContext } from "react";

export const useReview = () => {
  const ctx = useContext(ReviewContext);
  if (!ctx) throw new Error("useReview must be used within ReviewProvider");
  return ctx;
};