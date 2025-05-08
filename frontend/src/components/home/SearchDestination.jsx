const SearchDestination = () => {
  return (
    <div className="w-full px-4 md:px-8 mt-8 flex items-center justify-center">
      <div className="flex gap-3 items-center w-full max-w-[600px]">
        <img
          src="/home/air-shipping.png"
          alt="shipping"
          className="max-sm:size-[33px]"
        />
        <input
          type="text"
          placeholder="Search destination"
          className="border rounded-lg p-2 md:p-3 w-full outline-none text-lg"
        />
        <button className="bg-primary text-white hover:bg-transparent border border-primary hover:border-black hover:text-black/80 cursor-pointer transition-all duration-300 font-semibold font-montserrat py-2 px-5 md:px-7 md:py-3 rounded-sm">
          Search
        </button>
      </div>
    </div>
  );
};

export default SearchDestination;