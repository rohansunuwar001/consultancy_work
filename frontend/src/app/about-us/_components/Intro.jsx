import React from "react";

const Intro = () => {
  return (
    <div className="m-4 p-4">
      <div className="bg-[url('/aboutus.png')] bg-cover bg-no-repeat h-[420px] w-auto bg-center flex justify-center items-start flex-col overflow-hidden rounded-2xl">
        <div className="inner border-l-2 --font-montserrat border-[#fb5607] ml-22 flex flex-row justify-center items-center">
          <div className="content ml-5 ">
            <div className="text-5xl font-extrabold">
              <h1 className="text-[#ffffff] text-shadow-neutral-50">
                About<span className="text-[#FB5607]"> UniverQuest</span>
              </h1>
            </div>
            <div className="second text-sm font-semibold ">
              <h3 className="text-[#ffff]">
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
