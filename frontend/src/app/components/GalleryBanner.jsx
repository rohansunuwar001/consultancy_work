"use client";

import BannerwithBtn from "./BannerWithBtn";

const GalleryBanner = ({
  image1,
  titleFirst,
  titleSecond,
  btnText,
  assuranceList,
  highlightIndexes,
}) => {
  return (
    <div>
      <BannerwithBtn
        image={image1}
        titleFirst={titleFirst}
        titleSecond={titleSecond}
        btnText={btnText}
        assuranceList={assuranceList}
        highlightIndexes={highlightIndexes} // ✅ Pass it here
      />
    </div>
  );
};

export default GalleryBanner;
