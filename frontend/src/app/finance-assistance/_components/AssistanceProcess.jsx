import TitleDesc from "@/components/common/TitleDesc";

const data = [
  {
    icon: "/career-counselling/1.png",
    title: "Initial Assessment",
    description:
      "We evaluate your academic profile, financial situation, and educational goals to determine the best funding options.",
  },
  {
    icon: "/career-counselling/2.png",
    title: "Strategy Development",
    description:
      "Our experts create a personalized financial strategy combining scholarships, loans, and other funding sources.",
  },
  {
    icon: "/career-counselling/3.png",
    title: "Application Support",
    description:
      "We guide you through the application process for scholarships, grants, and loans, ensuring all documentation is perfect.",
  },
  {
    icon: "/career-counselling/4.png",
    title: "Ongoing Management",
    description:
      "Our experts identify and help you apply for scholarships matching your profile, increasing your chances of success.",
  },
];

const AssistanceProcess = () => {
  return (
    <div>
      <TitleDesc
        title="Our Financial Assistance Process"
        description="A structured approach to securing the financial support you need for your international education."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-4 p-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col shadow-[0_4px_24px_0_rgba(0,0,0,0.25)] rounded-xl p-5"
          >
            <img src={item.icon} alt={item.title} className="mb-4 size-12" />
            <h3 className="mb-2 text-lg font-semibold">{item.title}</h3>
            <p className="text-lighttext">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default AssistanceProcess;
