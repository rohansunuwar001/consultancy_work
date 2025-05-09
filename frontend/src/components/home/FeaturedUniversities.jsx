import TitleDesc from "../common/TitleDesc";

const FeaturedUniversities = () => {
  const universities = [
    {
      name: "University Of Cambridge",
      logo: "/home/universities/cambridge.png", // Changed to string path
      description:
        "The University of Cambridge, founded in 1209 in England, is a world-renowned institution known for academic excellence and historic contributions to science and education...",
      location: "England",
    },
    {
      name: "Harvard University",
      logo: "/home/universities/harvard.png", // Changed to string path
      description:
        "Harvard University, established in 1636 in the USA, is a prestigious Ivy League institution known for its academic excellence, influential research, and distinguished alumni...",
      location: "United States",
    },
    {
      name: "Cornell University",
      logo: "/home/universities/cornell.png", // Changed to string path
      description:
        "Cornell University, founded in 1865 in the USA, is a prominent Ivy League institution known for its diverse academic programs, research excellence, and global impact...",
      location: "United States",
    },
  ];

  return (
    <div className="mt-10">
      <TitleDesc
        title="Featured Universities"
        description="“Partnered Universities We Collaborate With for Your Global Education”"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8">
        {universities.map((university, index) => (
          <div
            key={index}
            className="bg-[#f7f7f7] rounded-lg overflow-hidden shadow-xl hover:scale-105 transition-all duration-300"
          >
            <div className="p-6">
              <div className="flex items-center mb-5">
                <img
                  src={university.logo} 
                  alt={university.name}
                  className="w-12 h-12 object-contain"
                />
                <h2 className="ml-3 text-xl font-semibold text-gray-800">
                  {university.name}
                </h2>
              </div>

              <p className="text-gray-600 mb-5 text-sm">
                {university.description}
              </p>

              <span className="text-[#353535] block mb-4">
                {university.location}
              </span>

              <button className="w-full cursor-pointer bg-primary border hover:bg-transparent hover:text-primary text-white px-6 py-2 rounded-md transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default FeaturedUniversities;
