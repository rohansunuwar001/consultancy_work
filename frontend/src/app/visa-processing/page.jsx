"use client";

import dynamic from "next/dynamic";
import Loading from "./../../app/loading";
import {
  image1,
  titleFirst,
  titleSecond,
  btnText,
  assuranceList,
  highlightIndexes,
} from "./../data/visa-processing/assuranceList";
import steps from "./../data/visa-processing/visaSteps";
import reasons from "./../data/visa-processing/whyChoose";
import countries from "../data/visa-processing/countries";
import student from "../data/visa-processing/students";

// Dynamically import components
const GalleryBanner = dynamic(() => import("../components/GalleryBanner"), {
  loading: () => <Loading />,
});
const TitleDesc = dynamic(() => import("@/components/common/TitleDesc"), {
  loading: () => <Loading />,
});
const Steps = dynamic(() => import("../../components/common/Steps"), {
  loading: () => <Loading />,
});
const Information = dynamic(() => import("@/components/common/Information"), {
  loading: () => <Loading />,
});
const Countries = dynamic(() => import("@/components/common/Countries"), {
  loading: () => <Loading />,
});
const Students = dynamic(() => import("@/components/common/Students"), {
  loading: () => <Loading />,
});

function VisaProcess() {
  return (
    <div>
      <GalleryBanner
        image1={image1}
        titleFirst={titleFirst}
        titleSecond={titleSecond}
        btnText={btnText}
        assuranceList={assuranceList}
        highlightIndexes={highlightIndexes}
      />

      <div className="bg-[#F9F9F9]">
        <TitleDesc
          title="Simple 4-Step Visa Process"
          description="We've simplified the visa application process to make your journey smooth and hassle-free"
        />
        <div className="grid px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {steps.map((item, index) => (
            <Steps
              key={index}
              src={item.src}
              title={item.title}
              subtitle={item.subtitle}
            />
          ))}
        </div>
      </div>

      <div>
        <TitleDesc
          title="Why Choose UniverQuest"
          description="We make your visa application process smooth and successful"
        />
        <div className="grid grid-cols-1 grid-rows-1 gap-2 px-[5em] md:grid-cols-2 md:grid-rows-1 lg:grid-cols-3 lg:grid-rows-1">
          {reasons.map((item, index) => (
            <Information
              key={index}
              src={item.src}
              title={item.title}
              subtitle={item.subtitle}
            />
          ))}
        </div>
      </div>

      <div>
        <TitleDesc
          title="Countries We Support"
          description="We help students pursue their dreams in top study destinations worldwide. Featured countries are shown below"
        />
        <div className="grid grid-cols-1 gap-4 px-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:px-[10em]">
          {countries.map((item, index) => (
            <Countries key={index} src={item.src} name={item.name} />
          ))}
        </div>
      </div>

      <div className="pb-[7em] md:pb-[10em]">
        <TitleDesc
          title="Student Success Stories"
          description="Hear from students who achieved their dreams with our help"
        />
        <div className="grid gap-2 px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {student.map((item, index) => (
            <Students
              key={index}
              photo={item.photo}
              name={item.name}
              university={item.university}
              quote={item.quote}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default VisaProcess;
