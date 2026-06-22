import Builder from "@/components/builder/Builder";
import Review from "@/components/review/Review";

const Home = () => {
  return (
    <div className="flex flex-col lg:flex-row xl:flex-col lg:gap-10 lg:py-20 w-full mx-auto">
      <Builder />
      <Review />
    </div>
  );
};

export default Home;
