import AboutCourse from "@/components/common/AboutCourse";
import { text, courseDetails } from "./../../data/ilets/courseDetails";
import CourseCard from "./CourseCard";

function CourseDetails() {
  return (
    <div className="mt-2 md:mt-6 lg:col-span-2">
      <div>
        <AboutCourse aboutCourse={text} />
      </div>
      <div className="grid-row-4 grid grid-cols-1 gap-4 p-1 sm:grid-cols-2 sm:grid-rows-2 md:p-4">
        {courseDetails.map((item, index) => {
          // console.log(item.list);
          return (
            <CourseCard
              key={index}
              name={item.name}
              description={item.description}
              list={item.list}
            />
          );
        })}
      </div>
    </div>
  );
}

export default CourseDetails;
