import FeaturedUniversities from "@/components/home/FeaturedUniversities";
import Hero from "@/components/home/Hero";
import Newsletter from "@/components/home/Newsletter";
import OurClasses from "@/components/home/OurClasses";
import SearchDestination from "@/components/home/SearchDestination";
import Testimonial from "@/components/home/Testimonial";
import WhatWeDeliver from "@/components/home/WhatWeDeliver";
import WhyChooseUs from "@/components/home/WhyChooseUs";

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
