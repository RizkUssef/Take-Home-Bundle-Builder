import ProductList from "./ProductList";
import reviewData from "@/data/review.json";
import TotalPrice from "./TotalPrice";
import Checkout from "./Checkout";

const Review = () => {
  return (
    <div className="w-full lg:w-[399px] xl:w-full xl:px-[61.5px] xl:py-[35px] bg-steps-bg lg:rounded-[10px] lg:rounded-bl-[0px] xl:flex xl:flex-row xl:justify-center xl:rounded-bl-[0px] xl:rounded-br-[0px] xl:py-[35px] xl:gap-[52px] px-[20px] py-[15px] pb-[31px] h-fit">
      <div className="flex flex-col justify-center items-center xl:w-[552px]">
        <div className="w-full">
          <p className="review-label mb-[25px] xl:hidden">Review</p>
          <div className="flex flex-col gap-2 pb-[10px] border-b border-review-card-border mb-[15px]">
            <h1 className="review-title">Your security system</h1>
            <p className="review-desc">
              Review your personalized protection system designed to keep what
              matters most safe.
            </p>
          </div>
          <ProductList reviewData={reviewData["review-products"]} />
        </div>
      </div>
      <div className="w-full xl:w-[486px]">
        <TotalPrice />
        <Checkout />
      </div>
    </div>
  );
};

export default Review;
