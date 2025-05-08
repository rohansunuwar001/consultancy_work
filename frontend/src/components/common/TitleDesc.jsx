import React from "react";

const TitleDesc = ({ title, description }) => {
  return (
    <div className="px-4 py-10">
      <div className="main-container">
        <div className="first flex justify-center items-center">
          <div className="text-3xl text-center font-semibold text-[#284B63]">
            <h3>
              <span className="relative inline-block after:block after:w-full after:h-1 after:bg-[#FB5607] after:mt-1">
                {title.split(" ")[0]}
              </span>{" "}
              {title.split(" ").slice(1).join(" ")}
            </h3>
          </div>
        </div>

        <div className="second flex justify-center items-center">
          <div className="text-md opacity-65 font-normal text-[#333] mt-4 w-[641px] text-center">
            <h4>{description}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleDesc;
