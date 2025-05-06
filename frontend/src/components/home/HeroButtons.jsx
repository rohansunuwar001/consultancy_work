const HeroButtons = () => {
  return (
    <div className="flex gap-8">
      <button className="bg-primary hover:bg-transparent hover:border hover:border-white cursor-pointer px-7 py-2.5 rounded-sm text-white">
        Start
      </button>
      <button className="bg-transparent hover:bg-primary cursor-pointer border border-white hover:border-none px-6 py-2 rounded-sm text-white">
        Learn More
      </button>
    </div>
  );
};
export default HeroButtons;
