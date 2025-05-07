"use client"
import { useRouter } from "next/navigation";
import TitleDesc from "../common/TitleDesc";

const data = [
  {
    number: "10+",
    description: "Years of Trusted Service",
  },
  {
    number: "12K+",
    description: "Dreams Supported",
  },
  {
    number: "150+",
    description: "Affiliated Universities",
  },
];

const WhatWeDeliver = () => {

    const router = useRouter();
  return (
    <div className="bg-[#F9F9F9]">
      <TitleDesc
        title="What We Deliver"
        description="UniverQuest is one of the best educational consultancies in Nepal for the USA, UK, Australia, Canada, New Zealand, Ireland, and Germany. We provide top-quality IELTS, PTE, TOEFL, SAT, GRE, and GMAT classes in Kathmandu, Nepal."
      />

      <div className="main-container flex justify-center items-center px-3">
        <div className="grid grid-cols-3 gap-8 md:gap-25">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center"
            >
              <p className="text-lg text-primary md:text-[64px] font-bold font-montserrat">{item.number}</p>
              <p className="text-sm text-[#353535] md:text-[22px] text-center font-montserrat font-semibold">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center items-center my-8 pb-6">
        <button onClick={() => router.push("/about-us")} className="bg-primary text-white hover:bg-transparent hover:border hover:text-black/80 cursor-pointer transition-all duration-300 font-semibold font-montserrat px-6 py-2 rounded-sm">Learn More</button>
      </div>
    </div>
  );
};

export default WhatWeDeliver;
