import Stamp from "@/assets/stamp/stamp.png";
import { useReview } from "@/hooks/useReview";

const TotalPrice = () => {
  const { getTotals } = useReview();
  const totals = getTotals();
  const fmt = (v: number) => `$${v.toFixed(2)}`;

  return (
    <div className="flex justify-between items-center xl:flex-col xl:gap-[16px]">
      <div className="flex items-center justify-between gap-[25px]">
        <div className="flex justify-center items-center xl:justify-between w-[78px] xl:w-[131px]">
          <img src={Stamp} alt="the stamp image" />
        </div>
        <div className="flex flex-col gap-5 hidden xl:flex">
          <h1 className="free-header">30-day hassle-free returns</h1>
          <p className="free-desc">
            If you're not totally in love with the product, we will refund you
            100%.
          </p>
        </div>
      </div>
      <div className="flex flex-col xl:flex-row xl:justify-between xl:w-full gap-2 items-end">
        <div className="xl:self-center">
          <p className="low-badge">as low as $19.19/mo</p>
        </div>
        <div className="flex justify-between items-center gap-2">
          <p className="original-total-price">{fmt(totals.original)}</p>
          <p className="current-total-price">{fmt(totals.current)}</p>
        </div>
      </div>
    </div>
  );
};

export default TotalPrice;
