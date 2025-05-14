import TitleDesc from "@/components/common/TitleDesc";

const data = [
  {
    icon: "/career-counselling/1.png",
    title: "Initial Consultation",
    description:
      "Free consultation to understand your career goals and challenges",
  },
  {
    icon: "/career-counselling/2.png",
    title: "Assessment",
    description: "Comprehensive evaluation of your skills and interests",
  },
  {
    icon: "/career-counselling/3.png",
    title: "Action Plan",
    description: "Develop a personalized career development strategy",
  },
  {
    icon: "/career-counselling/4.png",
    title: "Implementation",
    description: "Ongoing support and guidance throughout your journey",
  },
];

const CounsellingProcess = () => {
  return (
    <div>
      <TitleDesc
        title="Our Counselling Process"
        description="A structured approach to help you achieve your career goals"
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center text-center p-5 sm:p-8"
          >
            <img
              src={item.icon}
              alt={item.title}
              className="w-16 h-16 mb-4"
            />
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default CounsellingProcess;
