import Image from "next/image";
import React, { useState, useEffect } from "react";

const SuccessStory1 = ({ story }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedStory) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedStory]);

  return (
    <div className="main-container px-6 pt-10 pb-30 md:px-30 md:pb-40">
      <div className="inner-main max-w-8xl mx-auto grid w-full grid-cols-1 gap-20 md:grid-cols-2">
        {story.map((item, index) => {
          const isLast = index === story.length - 1;

          return (
            <div
              key={index}
              onClick={() => setSelectedStory(item)}
              className={`content-section transform cursor-pointer overflow-hidden rounded-lg bg-white shadow-md transition-transform duration-500 ease-in-out hover:scale-[1.02] hover:shadow-lg ${isLast ? "flex flex-col justify-center md:col-span-1" : ""}`}
            >
              <div className="img-section">
                <Image
                  src={item.image}
                  alt={item.title || "Success story image"}
                  width={900}
                  height={400}
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="text-section max-w-xl p-4 pl-6">
                <div className="title-section font-montserrat text-lg font-normal text-[#353535] xl:text-xl xl:font-semibold">
                  {item.title}
                </div>
                <div className="description-section font-outfit line-clamp-3 text-base text-[#8E8E8E] xl:text-lg">
                  {item.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Section */}
      {selectedStory && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#353535] px-4 py-6 md:px-6 xl:inset-x-70 xl:inset-y-3 xl:px-18"
        >
          {/* Close Button */}
          <button
            aria-label="Close Modal"
            onClick={() => setSelectedStory(null)}
            className="absolute top-4 right-4 z-50 text-white transition-transform hover:scale-110"
          >
            <Image src="/close.png" height={24} width={24} alt="Close" />
          </button>

          {/* Modal Content */}
          <div className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-[#FB5607CC] shadow-lg">
            {/* Image Section */}
            <div className="relative h-[200px] w-full sm:h-[300px] md:h-[400px] lg:h-[600px]">
              <Image
                src={selectedStory.image}
                alt={selectedStory.title}
                fill
                className="rounded-t-2xl object-cover"
              />
            </div>

            {/* Text Content */}
            <div className="p-4 text-center sm:p-6 md:p-8">
              <h2 className="font-montserrat text-xl font-semibold text-[#353535] sm:text-2xl md:text-3xl">
                {selectedStory.title}
              </h2>
              <p className="font-outfit mt-4 text-sm text-[#555] sm:text-base md:text-lg">
                {selectedStory.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SuccessStory1;
