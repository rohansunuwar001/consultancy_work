import React from "react";

const Intro = () => {
  return (
    <div className="sm:mt-4 sm:pt-4 items-center">
      <div className="bg-[url('/aboutus.png')] bg-cover bg-no-repeat h-[420px] lg:h-[520px] 2xl:h-[600px] w-auto bg-center flex justify-center items-start flex-col overflow-hidden">
        <div className="m-6 inner border-l-2 sm:border-l-4 pl-4 sm:pl-6 --font-montserrat border-[#fb5607] sm:ml-22 flex flex-row justify-center items-center overflow-hidden">
          <div className="content ml-5 cursor-pointer flex flex-col gap-3 items-start">
            <div className="text-6xl sm:text-6xl font-extrabold flex flex-col gap-4 sm:gap-0">
              <h1 className="text-[#ffffff] text-shadow-neutral-50">
                <span className="m-1 flex flex-wrap gap-2 sm:text-shadow-black">
                  About <span className="text-[#FB5607] flex flex-wrap">
                    Univer<span>Quest</span>
                  </span>
                </span>
              </h1>
            </div>
            <div className="second text-xl sm:text-lg font-semibold">
              <h3 className="text-[#ffff] flex flex-wrap gap-2 m-2 sm:text-shadow-black">
                Guiding Your Educational Journey
                <span className="text-[#FB5607]"> to Success</span>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
