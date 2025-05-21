"use client";

import dynamic from "next/dynamic";
import Loading from "./../../app/loading";

import {
  image1,
  titleFirst,
  titleSecond,
  btnText,
  list,
  highlightIndexes,
} from "./../data/admission-guidance/list";

import services from "../data/admission-guidance/consultingServices";
import admissionSteps from "../data/admission-guidance/admissionSteps";
import admissionReasons from "../data/admission-guidance/admissionSteps";

// Dynamic imports
const GalleryBanner = dynamic(() => import("../components/GalleryBanner"), {
  loading: () => <Loading />,
});
const TitleDesc = dynamic(() => import("@/components/common/TitleDesc"), {
  loading: () => <Loading />,
});
const AdmissionInformation = dynamic(
  () => import("./_components/AdmissionInformation"),
  {
    loading: () => <Loading />,
  },
);
const Steps = dynamic(() => import("@/components/common/Steps"), {
  loading: () => <Loading />,
});
const Information = dynamic(() => import("@/components/common/Information"), {
  loading: () => <Loading />,
});

function AdmissionGuidance() {
  return (
    <div>
      <GalleryBanner
        image1={image1}
        titleFirst={titleFirst}
        titleSecond={titleSecond}
        btnText={btnText}
        assuranceList={list}
        highlightIndexes={highlightIndexes}
      />

      <div>
        <TitleDesc
          title="Our Admission Consulting Services"
          description="Comprehensive support to help you achieve your academic goals"
        />
        <div className="grid grid-cols-1 grid-rows-1 gap-2 px-[2em] sm:px-[5em] md:grid-cols-2 md:grid-rows-1 lg:grid-cols-3 lg:grid-rows-1">
          {services.map((item, index) => (
            <AdmissionInformation
              key={index}
              src={item.src}
              title={item.title}
              subtitle={item.subtitle}
              list={item.list}
              tickSrc={item.tickSrc}
            />
          ))}
        </div>
      </div>

      <div className="bg-background">
        <TitleDesc
          title="Our Admission Process"
          description="A structured approach to help you achieve your academic goals"
        />
        <div className="grid px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {admissionSteps.map((item, index) => (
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
          title="Why Students Choose Us"
          description="Join thousands of successful students who achieved their academic dreams with us"
        />
        <div className="grid grid-cols-1 grid-rows-1 gap-2 px-[5em] pb-[8em] sm:pb-[10em] md:grid-cols-2 md:grid-rows-1 lg:grid-cols-3 lg:grid-rows-1">
          {admissionReasons.map((item, index) => (
            <Information
              key={index}
              src={item.src}
              title={item.title}
              subtitle={item.subtitle}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdmissionGuidance;
