interface ReviewPriceDisplayProps {
  compareAtPrice?: number | null | string;
  price: number | string;
}

const ReviewPriceDisplay = ({ compareAtPrice, price }: ReviewPriceDisplayProps) => {
  return (
    <div className="review-price-display">
      {compareAtPrice && <p className="review-price-original">${compareAtPrice}</p>}
      <p className={`review-price-current ${price === "free" ? "uppercase" : ""}`}>${price}</p>
    </div>
  );
};

export default ReviewPriceDisplay;
