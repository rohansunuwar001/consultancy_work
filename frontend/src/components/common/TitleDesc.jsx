import React from "react";

const TitleDesc = ({ title, description, icon }) => {
  return (
    <div className="px-4 py-10">
      <div className="main-container">
        <div className="first flex justify-center items-center">

          <div className="text-3xl flex gap-6 items-center font-semibold text-[#284B63]">
            <h3 className="text-center">
              <span className="relative inline-block after:block after:w-full after:h-1 after:bg-[#FB5607] after:mt-1">
                {title.split(" ")[0]}
              </span>{" "}
              {title.split(" ").slice(1).join(" ")} 
            </h3>
            {icon}
          </div>
        </div>

        <div className="second flex justify-center items-center">
          <div className="text-[16px] font-normal text-[#353535] mt-4 w-[641px] text-center">
            <h4>{description}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleDesc;
