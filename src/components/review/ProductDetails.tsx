import { getAssetUrl } from "@/utils/assets";

interface ProductDetailsProps {
  image: string;
  title: string;
  className?: string;
}

const ProductDetails = ({ image, title, className }: ProductDetailsProps) => {
  return (
    <div className="review-product-details">
      <div className={`flex justify-center items-center min-w-[41px] h-[41px] bg-white rounded-[5px] ${className}`}>
        <img
          className="review-product-image"
          src={getAssetUrl(image)}
          alt={title}
        />
      </div>
      <h3 className="review-product-title">{title}</h3>
    </div>
  );
};

export default ProductDetails;
