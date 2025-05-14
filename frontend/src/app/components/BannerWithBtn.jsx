import React from "react";
import BookButton from "./../../components/common/BookButton";
import TextandTitle from "./../../components/common/TextandTitle";
import AssuranceItem from "./../../components/common/AssuranceItem";

const BannerwithBtn = ({
  image,
  titleFirst,
  titleSecond,
  btnText,
  assuranceList = [],
  highlightIndexes = [],
}) => {
  return (
    <div className="relative bg-[#f7f7f7]">
      {" "}
      {/* Added relative positioning for overlay */}
      <div
        className="h-[420px] bg-cover bg-center bg-no-repeat lg:h-[520px] 2xl:h-[600px]"
        style={{ backgroundImage: `url(${image})` }}
      >
        {/* Optional: Add a subtle gradient for better text readability */}
        {/* <div className="absolute inset-0 bg-black/10"></div> */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-screen-2xl flex-col justify-center gap-6 px-4 py-6 md:gap-10">
          {" "}
          {/* Added relative and z-index */}
          {/* Text Section */}
          <TextandTitle
            titleFirst={titleFirst}
            titleSecond={titleSecond}
            highlightIndexes={highlightIndexes}
          />
          {/* Button */}
          <BookButton btnText={btnText} />
          {/* Assurance Items */}
          <AssuranceItem assuranceList={assuranceList} />
        </div>
      </div>
      {/* Opaque Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>{" "}
      {/* Adjust the opacity value (e.g., /10, /30, /50) */}
    </div>
  );
};

export default BannerwithBtn;
