import HeroSection from "@/components/common/HeroSection";
import features from "@/app/data/study-abroad/usa/universityFeatures";

import {
  btnText,
  highlightIndexesFirst,
  highlightIndexesSecond,
  image,
  titleFirst,
  titleSecond,
} from "@/app/data/study-abroad/usa/heroData";
import TitleDesc from "@/components/common/TitleDesc";
import Image from "next/image";
import CollegeCard from "../_components/CollegeCard";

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
      <div>
        <TitleDesc
          title="Why Choose U.S.A"
          description="The United States offers an unparalleled educational experience with countless
          advantages for international students."
        />
      </div>
      <div className="grid grid-cols-1 grid-rows-3 gap-8 p-8 md:grid-cols-3 md:grid-rows-1">
        {features.map((item, index) => {
          return (
            <CollegeCard
              key={index}
              image={item.image}
              alt={item.alt}
              title={item.title}
              description={item.description}
            />
          );
        })}
      </div>
      <div className="bg-background">
        <TitleDesc
          title="Top Universities in the U.S.A"
          description="Explore some of America's most prestigious educational institutions known for academic excellence and 
innovation."
        />
      </div>
    </div>
  );
}

export default page;
