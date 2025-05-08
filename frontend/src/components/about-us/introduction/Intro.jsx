import React from "react";

const Intro = () => {
  return (
    <div className="bg-[#f7f7f7] pb-10 px-4">
      <div className="bg-img bg-[url('/aboutus.png')] bg-cover bg-no-repeat bg-center h-[420px] lg:h-[520px] 2xl:h-[600px]">
        <div className="max-w-screen-2xl w-auto mx-auto h-full flex flex-row items-center gap-10 md:gap-20">
          {/* Text Section */}
          <div className="space-y-8">
            <div className="border-l-4 border-[#fb5607] pl-4.5">
              <h1 className="text-4xl sm:text-5xl  font-semibold text-[#fff] leading-tight">
                About{" "}
                <span className="text-[#FB5607]">
                  Univer<span>Quest</span>
                </span>
              </h1>
              <h3 className="text-lg sm:text-xl font-medium text-[#fff]">
                Guiding Your Educational Journey{" "}
                <span className="text-[#FB5607]">to Success</span>
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Intro;
