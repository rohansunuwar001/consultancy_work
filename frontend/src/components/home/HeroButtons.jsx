const HeroButtons = () => {
  return (
    <div className="flex gap-8">
      <button className="bg-primary hover:bg-primary/90 cursor-pointer px-7 py-2.5 rounded-sm text-white">
        Start
      </button>
      <button className="bg-transparent hover:bg-primary/10 cursor-pointer border border-white px-6 py-2 rounded-sm text-white">
        Learn More
      </button>
    </div>
  );
};
export default HeroButtons;
