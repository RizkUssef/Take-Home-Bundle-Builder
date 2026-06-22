import type { ReviewData } from "@/types/review";
import ProductDisplay from "./ProductDisplay";

const ProductList = ({ reviewData }: { reviewData: ReviewData }) => {
  if (!reviewData) return null;
  const displayTitle =
    window.innerWidth < 768 ? "Home monitoring plan" : "Plans";

  return (
    <div className="flex flex-col gap-[10px]">
      {Object.entries(reviewData).map(([category, products]) => (
        <div
          key={category}
          className="flex flex-col gap-2 lg:gap-[10px] pb-[10px] border-b-[1px] last:border-b-0 border-review-card-border"
        >
          {category === "plans" ? (
            <h1 className="review-stepper-value">{displayTitle}</h1>
          ) : category === "shipping" ? null : (
            <p className="review-stepper-value">{category}</p>
          )}
          {products.map((product) => (
            <ProductDisplay key={product.id} product={product} category={category as keyof ReviewData} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ProductList;
