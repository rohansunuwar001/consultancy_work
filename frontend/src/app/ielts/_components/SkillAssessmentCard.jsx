import SkillItem from "./SkillItem";

const AssessmentSkillsCard = () => {
  return (
    <div className="mx-auto overflow-hidden rounded-lg bg-white p-6">
      <div className="space-y-6">
        <SkillItem
          imageSrc="/ielts/Reading.png" // Update with your actual image path
          title="Reading"
          description="Assess your ability to read and understand academic texts."
        />
        <SkillItem
          imageSrc="/ielts/Writing.png" // Update with your actual image path
          title="Writing"
          description="Evaluate your ability to respond appropriately in writing."
        />
        <SkillItem
          imageSrc="/ielts/Speaking.png" // Update with your actual image path
          title="Speaking"
          description="Assess your ability to communicate effectively in English."
        />
        <SkillItem
          imageSrc="/ielts/Listening.png" // Update with your actual image path
          title="Listening"
          description="Test your ability to understand spoken English."
        />
      </div>
    </div>
  );
};

export default AssessmentSkillsCard;
