import type { Variant } from "@/types/variant";
import { getAssetUrl } from "@/utils/assets";

interface VariantSelectorProps {
  variants: Variant[];
  selectedVariantId: string;
  onSelect: (id: string) => void;
}

const VariantSelector = ({ variants, selectedVariantId, onSelect }: VariantSelectorProps) => {
  return (
    <div className="color-options">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          onClick={(e) => {
            e.stopPropagation(); // Avoid triggering card selection when clicking swatches
            onSelect(variant.id);
          }}
          className={`color-swatch ${
            variant.id === selectedVariantId ? "color-swatch--selected" : ""
          }`}
        >
          <img
            src={getAssetUrl(variant.swatch)}
            alt={variant.label}
            className="color-swatch-image"
          />
          <p className="color-swatch-text">{variant.label}</p>
        </button>
      ))}
    </div>
  );
};

export default VariantSelector;

