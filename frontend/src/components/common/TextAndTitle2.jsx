import React from "react";

// Helper to format words with highlight support
const formatTitleFirst = (text, highlightIndexes = []) => {
  const words = text.split(" ");
  return words.map((word, index) => {
    const isHighlighted = highlightIndexes.includes(index);
    return (
      <span
        key={index}
        className={isHighlighted ? "text-[#fb5607]" : "text-white"}
      >
        {word}{" "}
      </span>
    );
  });
};

const TextandTitle2 = ({
  titleFirst,
  highlightIndexesFirst,
  titleSecond,
  highlightIndexesSecond,
}) => {
  console.log(titleFirst, titleSecond);
  return (
    <div className="max-w-xl space-y-4 sm:max-w-4xl md:space-y-6">
      <div className="border-l-4 border-[#fb5607] pl-5">
        <h1 className="text-2xl leading-tight font-bold sm:text-4xl lg:text-6xl">
          {formatTitleFirst(titleFirst, highlightIndexesFirst)}
        </h1>
        <h3 className="mt-2 text-sm font-normal text-[#fff] sm:text-base md:text-xl">
          {formatTitleFirst(titleSecond, highlightIndexesSecond)}
        </h3>
      </div>
    </div>
  );
};

export default TextandTitle2;
