import AboutCourse from "@/components/common/AboutCourse";
import { text, courseDetails } from "./../../data/ilets/courseDetails";
import CourseCard from "./CourseCard";

function CourseDetails() {
  return (
    <div className="mt-6 border lg:col-span-2">
      <div>
        <AboutCourse aboutCourse={text} />
      </div>
      <div className="grid grid-cols-2 grid-rows-2 gap-4 p-4">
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
