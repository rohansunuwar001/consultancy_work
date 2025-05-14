import Image from 'next/image'
import React from 'react'

const SuccessStory1 = ({ story }) => {
  return (
    <div className="main-container px-6 md:px-30 py-10">
      <div className="inner-main grid grid-cols-1 md:grid-cols-2 gap-20 w-full max-w-8xl mx-auto">
        {story.map((item, index) => {
          const isLast = index === story.length - 1;

          return (
            <div
              key={index}
              className={`content-section shadow-md rounded-lg overflow-hidden bg-white transform
                transition-transform duration-500 ease-in-out hover:shadow-lg hover:scale-[1.02]
                ${isLast ? 'md:col-span-1 flex flex-col  justify-center' : ''}`}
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
                <div className="description-section text-[#8E8E8E] text-base xl:text-lg font-outfit">
                  {item.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SuccessStory1;
