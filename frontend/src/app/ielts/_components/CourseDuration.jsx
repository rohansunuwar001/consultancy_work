import AboutCourse from "@/components/common/AboutCourse";
import {
  courseOverview,
  AvailableBatches,
} from "./../../data/ilets/courseOverview";
import Image from "next/image";
import Details from "./Details";
import AvailableBatch from "./AvailableBatch";

function CourseDuration() {
  return (
    <div>
      <div>
        <AboutCourse aboutCourse={courseOverview} />
      </div>
      <div className="rounded-md border-1 border-[#C2C2C2] bg-[#FBFBFB] p-4">
        <div className="flex justify-between">
          <div className="flex w-fit flex-col">
            <p className="text-lighttext text-sm">
              {courseOverview.start.text}
            </p>
            <p className="text-sm font-semibold">{courseOverview.start.date}</p>
          </div>
          <div className="w-fit flex-col">
            <p className="text-lighttext text-sm">{courseOverview.end.text}</p>
            <p className="text-sm font-semibold">{courseOverview.end.date}</p>
          </div>
        </div>

        <div className="my-4 min-h-[1vh] min-w-full rounded-full bg-[#DEDEDE]"></div>
        <div className="grid grid-cols-2 grid-rows-2 gap-4">
          <Details
            text1={courseOverview.totalDuration.text}
            text2={courseOverview.totalDuration.duration}
          />
          <Details
            text1={courseOverview.totalHours.text}
            text2={courseOverview.totalHours.duration}
          />
          <Details
            text1={courseOverview.classes.text}
            text2={courseOverview.classes.duration}
          />
          <Details
            text1={courseOverview.Hours.text}
            text2={courseOverview.Hours.duration}
          />
        </div>

        <div className="mt-4 mb-2 flex flex-col">
          <div>
            <p className="text-lg font-semibold">
              {courseOverview.description}
            </p>
          </div>
          <div className="grid-row-4 sm:grid-row-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {AvailableBatches.map((item, index) => {
              return (
                <AvailableBatch
                  key={index}
                  text={item.name}
                  alt={item.alt}
                  image={item.logo}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CourseDuration;
