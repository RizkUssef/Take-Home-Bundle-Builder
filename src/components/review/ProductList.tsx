import type { ReviewData } from "@/types/review";
import ProductDisplay from "./ProductDisplay";
import TotalPrice from "./TotalPrice";

const ProductList = ({ reviewData }: { reviewData: ReviewData }) => {
  if (!reviewData) return null;

  return (
    <div className="flex flex-col gap-[10px]">
      {Object.entries(reviewData).map(([category, products]) => (
        <div
          key={category}
          className="flex flex-col gap-[10px] pb-[10px] border-b-[1px] last:border-b-0 border-review-card-border"
        >
          <p className="review-stepper-value">{category}</p>
          {products.map((product) => (
            <ProductDisplay key={product.id} product={product} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
