import { useState } from "react";
import { Link } from "react-router-dom";
import VariantSelector from "./VariantSelector";
import QuantityStepper from "../ui/QuantityStepper";
import Badge from "../ui/Badge";
import { getAssetUrl } from "@/utils/assets";
import type { Product } from "@/types/product";

const ProductCard = ({ product }: { product: Product }) => {
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.defaultVariant,
  );

  return (
    <div
      onClick={() => setSelected(!selected)}
      className={`product-card ${selected ? "product-card--selected" : ""}`}
    >
      <div className="product-card-image">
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
            value={quantity}
            onChange={setQuantity}
          />
          <div className="price-display">
            {product.compareAtPrice && (
              <p className="price-original">${product.compareAtPrice}</p>
            )}
            <p className="price-current">${product.price}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
