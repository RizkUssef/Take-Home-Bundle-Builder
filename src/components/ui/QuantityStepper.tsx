interface QuantityStepperProps {
  min?: number;
  max?: number;
  value?: number;
  onChange?: (value: number) => void;
}

const QuantityStepper = ({ min = 1, max = 10, value = 1, onChange }: QuantityStepperProps) => {
  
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
      <button disabled={value <= min} className="stepper-button" onClick={handleDecrement}>
        -
      </button>
      <p className="stepper-value">{value}</p>
      <button disabled={value >= max} className="stepper-button" onClick={handleIncrement}>+</button>
    </div>
  );
};

export default QuantityStepper;
