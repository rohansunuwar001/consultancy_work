"use client";

import dynamic from "next/dynamic";
import Loading from "./../app/loading"; // Adjust if necessary

const Hero = dynamic(() => import("@/components/home/Hero"), {
  loading: () => <Loading />,
});
const SearchDestination = dynamic(
  () => import("@/components/home/SearchDestination"),
  {
    loading: () => <Loading />,
  },
);
const WhatWeDeliver = dynamic(() => import("@/components/home/WhatWeDeliver"), {
  loading: () => <Loading />,
});
const WhyChooseUs = dynamic(() => import("@/components/home/WhyChooseUs"), {
  loading: () => <Loading />,
});
const OurClasses = dynamic(() => import("@/components/home/OurClasses"), {
  loading: () => <Loading />,
});
const FeaturedUniversities = dynamic(
  () => import("@/components/home/FeaturedUniversities"),
  {
    loading: () => <Loading />,
  },
);
const Testimonial = dynamic(() => import("@/components/home/Testimonial"), {
  loading: () => <Loading />,
});
const Newsletter = dynamic(() => import("@/components/home/Newsletter"), {
  loading: () => <Loading />,
});

export default function Home() {
  return (
    <div>
      <Hero />
      <SearchDestination />
      <WhatWeDeliver />
      <WhyChooseUs />
      <OurClasses />
      <FeaturedUniversities />
      <Testimonial />
      <Newsletter />
    </div>
  );
}
