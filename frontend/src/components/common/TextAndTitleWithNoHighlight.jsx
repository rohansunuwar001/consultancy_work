import React from "react";

const TextandTitleWithNoHighlight = ({ titleFirst, titleSecond }) => {
  return (
    <div className="max-w-xl space-y-4 pl-5 sm:max-w-4xl md:space-y-6">
      <div className="border-l-4 border-[#fb5607] pl-5">
        <h1 className="mb-4 text-2xl leading-tight font-bold text-[#284B63] sm:text-4xl lg:text-6xl">
          {titleFirst}
        </h1>
        <h3 className="mt-2 text-sm font-normal text-[#828282] sm:text-base md:text-xl">
          {titleSecond}
        </h3>
      </div>
    </div>
  );
};

export default TextandTitleWithNoHighlight;
