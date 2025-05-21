import React from "react";

const TitleDesc = ({ title, description, icon }) => {
  return (
    <div className="w-full px-4 py-10">
      <div className="main-container">
        <div className="first flex items-center justify-center">
          <div className="flex items-center gap-6 text-[1rem] font-semibold text-[#284B63] sm:text-[1.75rem]">
            <h3>
              <span className="relative inline-block after:mt-1 after:block after:h-1 after:w-full after:bg-[#FB5607]">
                {title.split(" ")[0]}
              </span>{" "}
              {title.split(" ").slice(1).join(" ")}
            </h3>
            {icon}
          </div>
        </div>

        <div className="second flex items-center justify-center">
          <div className="mt-4 w-[641px] text-center text-[0.625rem] font-normal wrap-normal text-[#828282] sm:text-[1rem]">
            <h4>{description}</h4>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleDesc;
