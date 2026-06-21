import Builder from "@/components/builder/Builder";

const Home = () => {
  return (
    <div className="flex gap-10 w-full">
      <Builder />
      <div className="w-1/3 bg-steps-bg rounded-[10px] p-[10px]"></div>
    </div>
  );
};

export default Home;
