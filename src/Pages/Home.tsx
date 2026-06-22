import Builder from "@/components/builder/Builder";
import Review from "@/components/review/Review";

const Home = () => {
  return (
    <div className="flex flex-col lg:justify-start lg:items-start lg:flex-row lg:gap-10 lg:py-20 lg:w-[95%] xl:flex-col xl:w-[80%] xl:min-w-[80%] w-full mx-auto">
      <Builder />
      <Review />
    </div>
  );
};

export default Home;
