import Image from 'next/image';
import React, { useState, useEffect } from 'react';

const SuccessStory1 = ({ story }) => {
  const [selectedStory, setSelectedStory] = useState(null);

  // Prevent background scroll when modal is open
  useEffect(() => {
    if (selectedStory) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedStory]);

  return (
    <div className="main-container px-6 md:px-30 py-10">
      <div className="inner-main grid grid-cols-1 md:grid-cols-2 gap-20 w-full max-w-8xl mx-auto">
        {story.map((item, index) => {
          const isLast = index === story.length - 1;

          return (
            <div
              key={index}
              onClick={() => setSelectedStory(item)}
              className={`cursor-pointer content-section shadow-md rounded-lg overflow-hidden bg-white transform
                transition-transform duration-500 ease-in-out hover:shadow-lg hover:scale-[1.02]
                ${isLast ? 'md:col-span-1 flex flex-col justify-center' : ''}`}
            >
              <div className="img-section">
                <Image
                  src={item.image}
                  alt={item.title || 'Success story image'}
                  width={900}
                  height={400}
                  className="w-full h-auto object-cover"
                />
              </div>
              <div className="text-section p-4 pl-6 max-w-xl">
                <div className="title-section text-[#353535] text-lg xl:text-xl font-normal xl:font-semibold font-montserrat">
                  {item.title}
                </div>
                <div className="description-section text-[#8E8E8E] text-base xl:text-lg font-outfit line-clamp-3">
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
          className="fixed  h-[100dvh] lg:h-[89dvh] inset-0 lg:inset-x-45 lg:inset-y-20 bg-[#353535] bg-opacity-90 flex justify-center items-center z-50 px-4 md:px-6 xl:px-18 py-10"
        >
          {/* Close Button */}
          <button
            aria-label="Close Modal"
            onClick={() => setSelectedStory(null)}
            className="absolute top-20 lg:top-5  right-6 text-white hover:scale-110 transition-transform z-50"
          >
            <Image src="/close.png" height={24} width={24} alt="Close" />
          </button>

          {/* Modal Content */}
          <div className="bg-[#FB5607] rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-lg">
            {/* Image Section */}
            <div className="relative w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px]">
              <Image
                src={selectedStory.image}
                alt={selectedStory.title}
                fill
                className="object-cover max-w-full rounded-t-2xl"
              />
            </div>

            {/* Text Content */}
            <div className="p-4 sm:p-6 md:p-8 text-center bg-white rounded-b-2xl">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#353535] font-montserrat">
                {selectedStory.title}
              </h2>
              <p className="mt-4 text-sm sm:text-base md:text-lg text-[#555] font-outfit">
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
