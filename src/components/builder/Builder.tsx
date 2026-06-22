import { useState } from "react";
import Steps from "@/data/products.json";
import AccordionStep from "./AccordionStep";
import type { Step } from "@/types/steps";

const Builder = () => {
  const steps = Steps.steps as unknown as Step[];
  const [openStepNumber, setOpenStepNumber] = useState<number | null>(
    steps.length > 0 ? steps[0].stepNumber : null,
  );

  return (
    <div className="flex flex-col justify-center items-center w-full gap-[13px] mt-[31px] lg:mt-0 lg:w-3/4 xl:w-full">
      <h1 className="text-center text-steps-heading lg:hidden xl:hidden builder-title">Let’s get started!</h1>
      {steps.map((step) => (
        <AccordionStep
          key={step.id}
          currentStep={step}
          isOpen={openStepNumber === step.stepNumber}
          onToggle={() => setOpenStepNumber((prev) => (prev === step.stepNumber ? null : step.stepNumber))}
          onOpenNext={() => {
            const next = steps.find((s) => s.stepNumber === step.stepNumber + 1);
            setOpenStepNumber(next ? next.stepNumber : null);
          }}
        />
      ))}
    </div>
  );
};

export default Builder;
