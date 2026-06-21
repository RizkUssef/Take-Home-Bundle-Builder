import Steps from "@/data/products.json";
import AccordionStep from "./AccordionStep";
import type { Step } from "@/types/steps";

const Builder = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-[13px]">
      {(Steps.steps as unknown as Step[]).map((step) => (
        <AccordionStep key={step.id} currentStep={step} />
      ))}
    </div>
  );
};

export default Builder;
