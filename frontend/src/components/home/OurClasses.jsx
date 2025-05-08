"use client";

import { useState } from "react";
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
      <TitleDesc
        title="Our Classes"
        description="“Discover the Knowledge and Skills We Help You Master”"
        icon={<img src="/home/cap.png" alt="cap" className="size-8" />}
      />

      {/* images */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 px-5 md:px-8">
        {images.map((image, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-md shadow-lg transition-transform duration-300 hover:scale-110"
          >
            <img
              src={image}
              alt={`class-${index}`}
              className="w-full h-full object-cover block"
            />
            <button
              className="absolute bottom-3 left-1/2 -translate-x-1/2 transform 
                       bg-primary font-medium text-white text-sm md:text-base 
                       py-2 px-4 md:py-2.5 md:px-6 rounded-md 
                       hover:bg-transparent border hover:text-primary 
                       transition-all duration-300 cursor-pointer 
                       opacity-0 group-hover:opacity-100"
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
export default OurClasses;
