"use client";

import dynamic from "next/dynamic";
import Loading from "./../loading";

// Dynamic component imports
const Hero = dynamic(() => import("./_components/Hero"), {
  loading: () => <Loading />,
});
const WhyChooseCounselling = dynamic(
  () => import("./_components/WhyChooseCounselling"),
  {
    loading: () => <Loading />,
  },
);
const Services = dynamic(() => import("./_components/Services"), {
  loading: () => <Loading />,
});
const CounsellingProcess = dynamic(
  () => import("./_components/CounsellingProcess"),
  {
    loading: () => <Loading />,
  },
);

const CareerCounselling = () => {
  return (
    <div className="pb-[5em] sm:pb-[8em]">
      <Hero />
      <WhyChooseCounselling />
      <Services />
      <CounsellingProcess />
    </div>
  );
};

export default CareerCounselling;
