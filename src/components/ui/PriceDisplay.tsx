interface PriceDisplayProps {
  compareAtPrice?: number | null;
  price: number;
}

const PriceDisplay = ({ compareAtPrice, price }: PriceDisplayProps) => {
  return (
    <div className="price-display flex-col xl:flex-row">
      {compareAtPrice && <p className="price-original">${compareAtPrice}</p>}
      <p className="price-current">${price}</p>
    </div>
  );
};

export default PriceDisplay;
