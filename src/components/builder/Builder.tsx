import Steps from "@/data/products.json";
import AccordionStep from "./AccordionStep";
import type { Step } from "@/types/steps";

const Builder = () => {
  return (
    <div className="flex flex-col justify-center items-center w-full gap-[13px] mt-[31px] lg:mt-0 lg:w-3/4 xl:w-full">
      <h1 className="text-center text-steps-heading lg:hidden xl:hidden builder-title">Let’s get started!</h1>
      {(Steps.steps as unknown as Step[]).map((step) => (
        <AccordionStep key={step.id} currentStep={step} defaultOpen={step.stepNumber === 1} />
      ))}
    </div>
  );
};

export default Builder;
