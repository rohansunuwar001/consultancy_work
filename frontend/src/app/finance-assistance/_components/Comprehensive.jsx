import TitleDesc from "@/components/common/TitleDesc";
const data = [
    {
        title: "Scholarship Application Support",
        description: "Our experts identify and help you apply for scholarships matching your profile, increasing your chances of success.",
    },
    {
        title: "Education Loan Guidance",
        description: "Navigate the complex world of education loans with our personalized assistance and preferred banking partnerships.",
    },
    {
        title: "Financial Planning Assistance",
        description: "Develop a comprehensive financial plan covering tuition, living expenses, and contingencies for your study abroad journey.",
    },
]

const Comprehensive = () => {
  return (
    <div>
      <TitleDesc
        title="Comprehensive Financial Services"
        description="We provide specialized financial guidance to help students navigate the complexities  of funding their international education journey"
      />

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 p-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-center p-6 border border-primary rounded-lg shadow-md"
            >
                <img src="/financial-assistance/Uni.png" className="size-11" />
              <h3 className="my-2 text-xl font-semibold">
                {item.title}
              </h3>
              <p className="text-lighttext">
                {item.description}
              </p>
            </div>
          ))}
        </div>
    </div>
  );
};
export default Comprehensive;
