import HeroSection from "../../components/common/HeroSection";
import {
  image,
  titleFirst,
  titleSecond,
  btnText,
  highlightIndexesFirst,
  highlightIndexesSecond,
} from "@/app/data/ilets/heroData";

import reasons from "../data/ilets/iletsProcess";
import Information from "@/components/common/Information";

function page() {
  return (
    <div>
      <HeroSection
        image={image}
        titleFirst={titleFirst}
        titleSecond={titleSecond}
        btnText={btnText}
        highlightIndexesFirst={highlightIndexesFirst}
        highlightIndexesSecond={highlightIndexesSecond}
      />
      <div className="mx-auto mt-[1rem] mb-[4.125rem] h-[2em] w-[51em] text-[0.875]">
        <p className="text-center text-[#353535]">
          With over a decade of experience in IELTS preparation, we've helped
          thousands of students achieve their target scores through our
          comprehensive and personalized approach.
        </p>
      </div>

      <div className="grid grid-cols-1 grid-rows-4 justify-items-center gap-2 px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
        {reasons.map((item, index) => {
          return (
            <Information
              key={index}
              src={item.src}
              title={item.title}
              subtitle={item.subtitle}
            />
          );
        })}
      </div>
    </div>
  );
}

export default page;
