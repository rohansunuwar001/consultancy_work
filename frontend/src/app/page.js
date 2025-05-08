import Hero from "@/components/home/Hero";
import SearchDestination from "@/components/home/SearchDestination";
import WhatWeDeliver from "@/components/home/WhatWeDeliver";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function Home() {
  return (
    <div>
      <Hero />
      <SearchDestination />
      <WhatWeDeliver />
      <WhyChooseUs />
    </div>
  );
}
