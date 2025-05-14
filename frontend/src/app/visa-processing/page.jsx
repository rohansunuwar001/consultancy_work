import Image from "next/image";
import GalleryBanner from "../components/GalleryBanner";
import Steps from "../../components/common/Steps";
import {
  image1,
  titleFirst,
  titleSecond,
  btnText,
  assuranceList,
  highlightIndexes,
} from "./../data/visa-processing/assuranceList";
import TitleDesc from "@/components/common/TitleDesc";

import steps from "./../data/visa-processing/visaSteps.js";
import reasons from "./../data/visa-processing/whyChoose.js";
import Information from "@/components/common/Information";
import countries from "../data/visa-processing/countries";
import Countries from "@/components/common/Countries";
import Students from "@/components/common/Students";
import student from "../data/visa-processing/students";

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
          description="We've simplified
        the
        visa
        application
        process
        to
        make
        your
        journey
        sooth
        and
        hassle-free"
        />
        <div className="grid px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {steps.map((item, index) => {
            return (
              <Steps
                key={index}
                src={item.src}
                title={item.title}
                subtitle={item.subtitle}
              />
            );
          })}
        </div>
      </div>

      <div>
        <TitleDesc
          title="Why Choose UniverQuest"
          description="We make your visa application process smooth and successful"
        />
        <div className="grid grid-cols-1 grid-rows-1 gap-2 px-[5em] md:grid-cols-2 md:grid-rows-1 lg:grid-cols-3 lg:grid-rows-1">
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

      <div>
        <TitleDesc
          title="Countries We Support"
          description="We help students pursue their dreams in top study destinations worldwide.Featured countries are shown below"
        />
        <div className="grid px-[10em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {countries.map((item, index) => {
            return <Countries src={item.src} key={index} name={item.name} />;
          })}
        </div>
      </div>

      <div>
        <TitleDesc
          title="Student Success Stories"
          description="Hear from students who acheived their dreams with our help"
        />
        <div className="grid gap-2 px-[5em] md:grid-cols-2 md:grid-rows-2 lg:grid-cols-4 lg:grid-rows-1">
          {student.map((item, index) => {
            return (
              <Students
                key={index}
                photo={item.photo}
                name={item.name}
                university={item.university}
                quote={item.quote}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default VisaProcess;
