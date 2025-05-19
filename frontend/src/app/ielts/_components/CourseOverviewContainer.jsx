import AboutIelts from "./AboutIelts";
import aboutIelts from "@/app/data/ilets/aboutIelts";
import CourseDuration from "./CourseDuration";
import CourseDetails from "./CourseDetails";

function CourseOverviewContainer() {
  return (
    <div className="mx-auto h-auto w-[95%] border shadow-xl">
      <div className="bg-primary mb-5 rounded-t-2xl p-2 text-[1.75rem] font-semibold text-white">
        Course Overview
      </div>
      <div className="grid grid-cols-1 grid-rows-3 lg:grid-cols-2 lg:grid-rows-2">
        <AboutIelts aboutIelts={aboutIelts} />
        <CourseDuration />
        <CourseDetails />
      </div>
    </div>
  );
}

export default CourseOverviewContainer;
