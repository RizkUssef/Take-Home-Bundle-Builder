import { useState } from "react";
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

const ProductDisplay = ({
  product,
}: {
  product:
    | ReviewCamera
    | ReviewSensor
    | ReviewAccessory
    | ReviewPlan
    | ReviewShipping;
}) => {
  const [quantity, setQuantity] = useState<number>(product?.quantity);
  return (
    <div className="review-product-display lg:py-[11px] p-0">
      <ProductDetails image={product.image} title={product.name} className={`${product.name === "Cam Unlimited" ? "!bg-transparent !border-0 !min-w-5 !w-5" : ""}`} />
      {quantity && (
        <ReviewQuantityStepper value={quantity} onChange={setQuantity} />
      )}
      <ReviewPriceDisplay
        price={product.price}
        compareAtPrice={product.compareAtPrice}
      />
    </div>
  );
};

export default ProductDisplay;
