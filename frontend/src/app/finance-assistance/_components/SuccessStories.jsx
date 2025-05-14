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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-6">
            {students.map((student, index) => (
          <div key={index} className="px-8">
            <div className="rounded-xl bg-white p-5 shadow-xl">
              <div className="flex items-center gap-4">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="size-14 rounded-full"
                />
                <div>
                  <h3 className="font-merriweather mt-4 text-xl font-medium">
                    {student.name}
                  </h3>
                  <p className="text-sm">
                    {student.education}
                  </p>
                </div>
              </div>

              <p className="text-lighttext mt-2">{student.description}</p>
              <div className="my-4 flex items-center">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <img
                      key={i}
                      src="/home/testimonial/staricon.png"
                      alt="star-icon"
                      className="size-4"
                    />
                  ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default SuccessStories;
