import Stamp from "@/assets/stamp/stamp.png";

const TotalPrice = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="flex justify-center items-center md:w-[78px]">
        <img src={Stamp} alt="the stamp image" />
      </div>
      <div className="flex flex-col gap-2 items-end">
        <div>
          <p className="low-badge">as low as $19.19/mo</p>
        </div>
        <div className="flex justify-between items-center gap-2">
          <p className="original-total-price">$238.81</p>
          <p className="current-total-price">$187.89</p>
        </div>
      </div>
    </div>
  );
};

export default TotalPrice;
