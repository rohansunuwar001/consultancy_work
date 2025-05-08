import TitleDesc from "../common/TitleDesc";

const images = [
  "/home/ielts.png",
  "/home/toefl.png",
  "/home/pte.png",
  "/home/sat.png",
];

const OurClasses = () => {
  return (
    <div>
      <div className="">
        <TitleDesc title="Our Classes" description="What we teach you!" />
        <img src="/home/cap.png" alt="" />
      </div>

      {/* images */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 px-5 md:px-7">
        {images.map((image, index) => (
          <div
            key={index}
            className="flex justify-center items-center shadow-md rounded-md"
          >
            <img
              src={image}
              alt={`class-${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};
export default OurClasses;
