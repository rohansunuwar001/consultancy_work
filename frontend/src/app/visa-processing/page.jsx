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
      </div>
    </div>
  );
}

export default VisaProcess;
