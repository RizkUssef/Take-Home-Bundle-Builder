import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import VariantSelector from "./VariantSelector";
import QuantityStepper from "../ui/QuantityStepper";
import Badge from "../ui/Badge";
import { getAssetUrl } from "@/utils/assets";
import type { Product } from "@/types/product";
import PriceDisplay from "../ui/PriceDisplay";
import type { ReviewData } from "@/types/review";
import { useReview } from "@/hooks/useReview";


const ProductCard = ({
  product,
  category,
}: {
  product: Product;
  category: string;
}) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.defaultVariant,
  );
  const { reviewData, toggleProduct, updateQuantity } = useReview();

  const isSelected = useMemo(() => {
    const list = (reviewData as ReviewData)[category as keyof ReviewData] as { id: string }[] | undefined;
    return !!list && list.some((p) => p.id === product.id);
  }, [reviewData, category, product.id]);

  const handleCardClick = () => {
    toggleProduct(category as keyof ReviewData, product, quantity);
  };

  const onQtyChange = (qty: number) => {
    setQuantity(qty);
    if (isSelected) {
      updateQuantity(category as keyof ReviewData, product.id, qty);
    }
  };

  const list = (reviewData as ReviewData)[category as keyof ReviewData] as { id: string; quantity?: number }[] | undefined;
  const found = list?.find((p) => p.id === product.id);
  const displayedQuantity = found && typeof found.quantity === "number" ? found.quantity : quantity;

  return (
    <div
      onClick={handleCardClick}
      className={`product-card flex-row min-w-[361.5px] max-w-[361.5px] xl:flex-col xl:min-w-[224.6px] xl:max-w-[224.6px] xl:h-[331px] ${isSelected ? "product-card--selected" : ""}`}
    >
      <div className="product-card-image w-[101px]  xl:w-full">
        {product.badge && <Badge text={product.badge} />}
        <img
          className="w-full h-full object-contain"
          src={getAssetUrl(product.image)}
          alt={`${product.name} image`}
        />
      </div>
      <div className="product-card-details">
        <h1 className="product-card-title">{product.name}</h1>
        <p className="product-card-description">{product.description}</p>
        <Link
          className="product-card-link"
          to={product.learnMoreUrl}
          onClick={(e) => e.stopPropagation()}
        >
          Learn More
        </Link>
        {product.variants && product.variants.length > 0 && (
          <VariantSelector
            variants={product.variants}
            selectedVariantId={selectedVariantId}
            onSelect={setSelectedVariantId}
          />
        )}
        <div
          className="product-card-footer"
          onClick={(e) => e.stopPropagation()}
        >
          <QuantityStepper
            min={1}
            max={10}
            value={displayedQuantity}
            onChange={onQtyChange}
          />
          <PriceDisplay
            compareAtPrice={product.compareAtPrice}
            price={product.price}
          />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
