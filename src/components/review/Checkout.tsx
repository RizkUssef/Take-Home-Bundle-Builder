import React, { useState } from "react";
import { useReview } from "@/hooks/useReview";

const Checkout = () => {
  const { saveReview } = useReview();
  const [saved, setSaved] = useState(false);

  const onSave = () => {
    saveReview();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="flex flex-col justify-center items-center gap-2">
      <p className="congrats">Congrats! You’re saving $50.92 on your security bundle!</p>
      <button className="checkout-btn">Checkout</button>
      <button onClick={onSave} className="save-link italic cursor-pointer">
        {saved ? "Saved!" : "Save my system for later"}
      </button>
    </div>
  );
};

export default Checkout;
