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
import UniversityCard from "../_components/UniversityCard";
import universities from "@/app/data/study-abroad/usa/topUniversities";
import AboutCourse from "@/components/common/AboutCourse";
import whatYouNeed from "@/app/data/study-abroad/whatYouNeed";
import SkillItem from "@/app/ielts/_components/SkillItem";
import whatYouNeedForIelts from "@/app/data/study-abroad/usa/whatYouNeedForIelts";
import Buttons from "@/components/common/ButtonHoverOrange";
import contactInformation from "@/app/data/study-abroad/contactInformation";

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
      <div className="grid grid-cols-1 grid-rows-3 gap-8 px-8 py-14 md:grid-cols-3 md:grid-rows-1">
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
      <div className="bg-background mb-4 pb-12">
        <TitleDesc
          title="Top Universities in the U.S.A"
          description="Explore some of America's most prestigious educational institutions known for academic excellence and 
          innovation."
        />
        <div className="grid grid-cols-1 grid-rows-6 gap-8 px-2 sm:px-12 md:grid-cols-2 md:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2">
          {universities.map((item, index) => {
            return (
              <UniversityCard
                key={index}
                name={item.name}
                location={item.location}
                image={item.image}
                rank={item.rank}
                alt={item.alt}
              />
            );
          })}
        </div>
      </div>
      <div className="flex flex-col p-8 lg:grid lg:grid-cols-3">
        <div>
          <AboutCourse aboutCourse={whatYouNeed} />
          <p className="pl-5">{whatYouNeed.description}</p>
        </div>
        <div className="rounded-2xl shadow-2xl lg:col-span-2">
          <div className="mx-auto overflow-hidden rounded-lg bg-white p-6">
            <div className="space-y-10">
              {whatYouNeedForIelts.map((item, index) => {
                return (
                  <SkillItem
                    key={index}
                    imageSrc={item.imageSrc}
                    title={item.title}
                    description={item.description}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background flex flex-col items-center pb-20 sm:pb-40">
        <TitleDesc
          title="Need Help Applying?"
          description="Our experienced consultants are ready to guide you through every step of your journey to studying in the USA. From university selection to visa application, we've got you covered."
        />
        <Buttons text="Talk to a consultant" />
        <div className="mt-10 grid h-auto w-[90%] grid-cols-1 grid-rows-3 gap-10 sm:grid-cols-3 sm:grid-rows-1 md:w-[70%]">
          {contactInformation.map((item, index) => {
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center rounded-2xl p-2 shadow-xl sm:p-6"
              >
                <Image
                  alt="image"
                  src={item.image}
                  width={15}
                  height={15}
                  className="mb-4"
                />
                <p className="text-center">{item.text}</p>
                <p className="text-lighttext text-center text-xs">
                  {item.value}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default page;
