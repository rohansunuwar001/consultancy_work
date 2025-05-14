import TitleDesc from "@/components/common/TitleDesc";

const students = [
  {
    photo: "/financial-assistance/profile-icon.png",
    name: "Emily Richardson",
    education: "MBA student, Harvard Business School",
    description:
      '"The financial guidance I received was invaluable. They helped me secure a combination of scholarships and favorable loans that made my Harvard MBA possible. Their step-by-step approach simplified what seemed like an overwhelming process."',
  },
  {
    photo: "/financial-assistance/profile-icon.png",
    name: "Rajiv Patel",
    education: "Engineering Student,MIT",
    description:
      '"Coming from a middle-class family in Mumbai, studying at MIT seemed financially impossible. The consultants helped me identify and apply for scholarships I didnt even know existed. Their financial planning made my dream a reality."',
  },
];

const SuccessStories = () => {
  return (
    <div>
      <TitleDesc
        title="Student Success Stories"
        description="Hear from students who successfully funded their international education with our help."
      />
    </div>
  );
};
export default SuccessStories;
