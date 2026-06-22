import ProductList from "./ProductList";
import reviewData from "@/data/review.json";
import TotalPrice from "./TotalPrice";
import Checkout from "./Checkout";

const Review = () => {
  return (
    <div className="w-full lg:w-[399px] bg-steps-bg lg:rounded-[10px] lg:rounded-bl-[0px] px-[20px] py-[15px] pb-[31px] h-fit">
      <p className="review-label mb-[25px]">Review</p>
      <div className="flex flex-col gap-2 pb-[10px] border-b border-review-card-border mb-[15px]">
        <h1 className="review-title">Your security system</h1>
        <p className="review-desc">
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </div>
      <ProductList reviewData={reviewData["review-products"]} />
      <TotalPrice />
      <Checkout />
    </div>
  );
};

export default Review;
