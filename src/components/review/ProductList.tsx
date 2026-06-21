import ProductDisplay from "./ProductDisplay";
import reviewData from "@/data/review.json";

const ProductList = () => {
  return (
    <div className="flex flex-col gap-[10px]">
      {Object.entries(reviewData["review-products"]).map(
        ([category, products]) => (
          <div key={category} className="flex flex-col gap-[10px] pb-[10px] border-b-[1px] border-review-card-border">
            <p className="review-stepper-value">{category}</p>
            {products.map((product) => (
              <ProductDisplay key={product.id} product={product} />
            ))}
          </div>
        ),
      )}
    </div>
  );
};

export default ProductList;
