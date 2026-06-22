import React from "react";
import { Link } from "react-router-dom";

const Checkout = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-2">
      <p className="congrats">Congrats! You’re saving $50.92 on your security bundle!</p>
      <button className="checkout-btn">Checkout</button>
      <Link to="/">
        <p className="save-link italic">Save my system for later</p>
      </Link>
    </div>
  );
};

export default Checkout;
