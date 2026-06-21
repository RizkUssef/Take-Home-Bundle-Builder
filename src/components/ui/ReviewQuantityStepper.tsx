interface ReviewQuantityStepperProps {
  min?: number;
  max?: number;
  value?: number;
  onChange?: (value: number) => void;
}

const ReviewQuantityStepper = ({ min = 1, max = 10, value = 1, onChange }: ReviewQuantityStepperProps) => {
  
  const handleIncrement = () => {
    if (value < max) {
      onChange?.(value + 1);
    }
  };

  const handleDecrement = () => {
    if (value > min) {
      onChange?.(value - 1);
    }
  };
    
  return (
    <div className="flex justify-between items-center gap-2">
      <button disabled={value <= min} className="review-stepper-button" onClick={handleDecrement}>
        -
      </button>
      <p className="review-stepper-value">{value}</p>
      <button disabled={value >= max} className="review-stepper-button" onClick={handleIncrement}>+</button>
    </div>
  );
};

export default ReviewQuantityStepper;
