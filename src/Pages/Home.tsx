import Builder from "@/components/builder/Builder";
import Review from "@/components/review/Review";

const Home = () => {
  return (
    <div className="flex gap-10 py-20 mx-auto">
      <Builder />
      <Review />
    </div>
  );
};

export default Home;
