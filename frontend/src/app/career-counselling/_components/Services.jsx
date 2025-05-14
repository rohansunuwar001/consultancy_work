import TitleDesc from "../../../components/common/TitleDesc";

const data = [
  {
    icon: "/career-counselling/asessment.png",
    title: "Career Assessment",
    description:
      "Comprehensive evaluation of your skills, interests, and personality to identify suitable career paths.",
  },
  {
    icon: "/career-counselling/service2.png",
    title: "Career Planning",
    description:
      "Develop a structured career roadmap with clear goals and actionable steps for success.",
  },
  {
    icon: "/career-counselling/service3.png",
    title: "Resume Building",
    description:
      "Professional assistance in creating compelling resumes and cover letters that stand out.",
  },
  {
    icon: "/career-counselling/service4.png",
    title: "Interview Preparation",
    description:
      "Mock interviews and feedback sessions to improve your interview performance.",
  },
  {
    icon: "/career-counselling/service5.png",
    title: "LinkedIn Optimization",
    description:
      "Expert guidance on creating and optimizing your professional online presence.",
  },
  {
    icon: "/career-counselling/service6.png",
    title: "Career Development",
    description:
      "Ongoing support and guidance for professional growth and advancement.",
  },
];

const Services = () => {
  return (
    <div>
      <TitleDesc
        title={"Our Career Counselling Services"}
        description="Comprehensive career guidance services to help you achieve your professional goals"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-9 p-5 md:p-10">
        {data.map((item, index) => (
            <div
                key={index}
                className="flex flex-col p-6 rounded-lg shadow-lg"
            >
                <img
                src={item.icon}
                alt={item.title}
                className="size-10 mb-4"
                />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
            </div>
        ))}
      </div>
    </div>
  );
};
export default Services;
