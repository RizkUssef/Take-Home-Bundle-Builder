import Steps from "@/data/products.json";
import AccordionStep from "./AccordionStep";

const Builder = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-[13px]">
      {Steps.steps.map((step) => (
        <AccordionStep key={step.id} currentStep={step} />
      ))}
    </div>
  );
};

export default Builder;
