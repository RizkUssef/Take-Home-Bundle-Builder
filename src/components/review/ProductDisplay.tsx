import {} from "react";
import ReviewPriceDisplay from "../ui/ReviewPriceDisplay";
import ReviewQuantityStepper from "../ui/ReviewQuantityStepper";
import ProductDetails from "./ProductDetails";

import type {
  ReviewCamera,
  ReviewSensor,
  ReviewAccessory,
  ReviewPlan,
  ReviewShipping,
} from "@/types/review";
import type { ReviewData } from "@/types/review";
import { useReview } from "@/hooks/useReview";

const ProductDisplay = ({
  product,
  category,
}: {
  product:
    | ReviewCamera
    | ReviewSensor
    | ReviewAccessory
    | ReviewPlan
    | ReviewShipping;
  category: keyof ReviewData;
}) => {
  const { updateQuantity } = useReview();

  const onChange = (val: number) => {
    updateQuantity(category, product.id, val);
  };

  return (
    <div className="review-product-display lg:py-[11px] p-0">
      <ProductDetails image={product.image} title={product.name} className={`${product.name === "Cam Unlimited" ? "!bg-transparent !border-0 !min-w-5 !w-5" : ""}`} />
      {typeof product.quantity === "number" && (
        <ReviewQuantityStepper value={product.quantity ?? 1} onChange={onChange} />
      )}
      <ReviewPriceDisplay
        price={product.price}
        compareAtPrice={product.compareAtPrice}
      />
      {/* <button onClick={onRemove} className="text-xs text-red-500 ml-2">Remove</button> */}
    </div>
  );
};

export default ProductDisplay;
