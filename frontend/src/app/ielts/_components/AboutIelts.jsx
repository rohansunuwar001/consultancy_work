import AboutCourse from "@/components/common/AboutCourse";
import AssessmentSkillsCard from "./SkillAssessmentCard";

function AboutIelts({ aboutIelts }) {
  return (
    <div className="border">
      <div>
        <AboutCourse aboutCourse={aboutIelts} />
      </div>
      <div>
        <p className="mt-4 px-4 text-[1rem] font-normal text-[#353535]">
          {aboutIelts.description}
        </p>
      </div>

      <div>
        <AssessmentSkillsCard />
      </div>
    </div>
  );
}

export default AboutIelts;
