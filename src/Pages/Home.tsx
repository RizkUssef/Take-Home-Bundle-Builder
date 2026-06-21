import Builder from "@/components/builder/Builder";
import ProductList from "@/components/review/ProductList";

const Home = () => {
  return (
    <div className="flex gap-10 py-20 mx-auto">
      <Builder />
      <div className="w-[399px] h-[855px] bg-steps-bg rounded-[10px] p-[10px]">
        <p className="review-label mb-[25px]">Review</p>
        <div className="flex flex-col gap-2 pb-[10px] border-b border-review-card-border mb-[15px]">
          <h1 className="review-title">Your security system</h1>
          <p className="review-desc">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
        </div>
        <ProductList />
      </div>
    </div>
  );
};

export default Home;
