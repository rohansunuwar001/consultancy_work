import HeroSection from "../../components/common/HeroSection";
import aboutIelts from "../data/ilets/aboutIelts";

import {
  btnText,
  highlightIndexesFirst,
  highlightIndexesSecond,
  image,
  titleFirst,
  titleSecond,
} from "@/app/data/ilets/heroData";

import Information from "@/components/common/Information";
import reasons from "../data/ilets/iletsProcess";
import AboutIelts from "./_components/AboutIelts";
import CourseOverviewContainer from "./_components/CourseOverviewContainer";
import StudentReview from "./_components/StudentReview";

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
      <div className="mx-auto mt-[1rem] mb-[4.125rem] h-[2em] max-w-[51em] text-[0.875]">
        <p className="text-center text-[#353535]">
          With over a decade of experience in IELTS preparation, we've helped
          thousands of students achieve their target scores through our
          comprehensive and personalized approach.
        </p>
      </div>

      <div className="mb-10 grid grid-cols-1 grid-rows-4 justify-items-center gap-2 px-2 md:grid-cols-2 md:grid-rows-2 md:px-[5em] lg:grid-cols-4 lg:grid-rows-1">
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

      <CourseOverviewContainer />

      <StudentReview />
    </div>
  );
}

export default page;
