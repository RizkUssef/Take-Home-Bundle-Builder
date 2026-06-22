import ProductCard from "./ProductCard";
import Chevron from "../ui/Chevron";
import type { Step } from "@/types/steps";
import { getAssetUrl } from "@/utils/assets";
import StepsData from "@/data/products.json";
import type { ReviewData } from "@/types/review";
import { useReview } from "@/hooks/useReview";

type Props = {
  currentStep: Step;
  isOpen: boolean;
  onToggle: () => void;
  onOpenNext: () => void;
};

const AccordionStep = ({ currentStep, isOpen, onToggle, onOpenNext }: Props) => {
  const { reviewData } = useReview();

  const nextStep = StepsData.steps.find(
    (step) => step.stepNumber === currentStep.stepNumber + 1,
  );
  const nextBtnText = nextStep ? `Next: ${nextStep.title}` : "Finish Bundle";

  return (
    <div className="w-full">
      {currentStep.status === "closed" && !isOpen ? (
        <div key={currentStep.id} className="w-full border-b border-steps-divider">
          <div
            className="flex flex-col  justify-center items-center gap-[15px]  w-full pb-[15px]"
          >
            <div className="w-full border-b border-steps-divider p-[10px]">
              <p className="step-label">Step {currentStep.stepNumber} of 4</p>
            </div>
            <div className="flex justify-between items-center w-full px-[10px]">
              <div className="flex justify-between items-center gap-2">
                <img
                  className="step-icon"
                  src={getAssetUrl(currentStep.icon)}
                  alt="Step icon"
                />
                <h1 className="step-title">{currentStep.title}</h1>
              </div>
              <div
                onClick={onToggle}
                className="flex justify-between items-center gap-1"
              >
                <Chevron direction={isOpen ? "up" : "down"} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          key={currentStep.id}
          className={`flex flex-col justify-center items-center gap-[15px] w-full ${isOpen ? "bg-steps-bg rounded-[10px] pb-[20px]" : "border-b border-steps-divider justify-center items-center gap-[15px] w-full pb-[15px]"}`}
        >
          <div className="w-full border-b border-steps-divider p-[10px]">
            <p className="step-label">Step {currentStep.stepNumber} of 4</p>
          </div>
          <div className="flex justify-between items-center w-full px-[10px]">
            <div className="flex justify-between items-center gap-2">
              <img
                className="step-icon"
                src={getAssetUrl(currentStep.icon)}
                alt="Step icon"
              />
              <h1 className="step-title">{currentStep.title}</h1>
            </div>
            <div
              onClick={onToggle}
              className="flex justify-between items-center gap-1"
            >
              <p className="selection-badge">
                <span>{(() => {
                  const key = currentStep.id as keyof ReviewData;
                  const list = reviewData[key] as unknown as any[] | undefined;
                  return Array.isArray(list) ? list.length : 0;
                })()}</span> selected
              </p>
              <Chevron direction={isOpen ? "up" : "down"} />
            </div>
          </div>
          {isOpen && (
            <>
              <div className="products-list">
                {currentStep.products.length === 0 && (
                  <p className="text-center text-red-500">
                    No products available
                  </p>
                )}
                {currentStep.products.map((product) => (
                  <ProductCard key={product.id} product={product} category={currentStep.id} />
                ))}
              </div>
              <div className="btn-wrapper">
                <button
                  className="next-btn"
                  onClick={() => {
                    // close current and open next via parent callbacks
                    onOpenNext();
                  }}
                >
                  {nextBtnText}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default AccordionStep;
