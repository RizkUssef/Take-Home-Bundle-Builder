import ProductList from "./ProductList";
import reviewData from "@/data/review.json";

const Review = () => {
  return (
    <div className="w-[399px] h-[855px] bg-steps-bg rounded-[10px] rounded-bl-[0px] p-[10px]">
      <p className="review-label mb-[25px]">Review</p>
      <div className="flex flex-col gap-2 pb-[10px] border-b border-review-card-border mb-[15px]">
        <h1 className="review-title">Your security system</h1>
        <p className="review-desc">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </div>
      <ProductList reviewData={reviewData["review-products"]} />
    </div>
  );
};

export default Review;
