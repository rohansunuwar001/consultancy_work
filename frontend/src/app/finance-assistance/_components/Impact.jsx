import TitleDesc from "@/components/common/TitleDesc";
const data = [
    {
        number: "5200+",
        title: "Students Assisted",
        description: "Students from over 45 countries have benefited from our financial guidance services.",
    },
    {
        number: "87%",
        title: "Scholarship Success Rate",
        description: "Our students have a significantly higher success rate in securing scholarships than the global average.",
    },
    {
        number: "$42M+",
        title: "Total Funding Secured",
        description: "We've helped our students secure over $42 million in scholarships, grants, and favorable loans.",
    },
]

const Impact = () => {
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
              className="flex flex-col text-center justify-center p-6 border border-primary rounded-lg shadow-md bg-[#F7F7F7]"
            >
              <h1 className="text-primary text-2xl font-semibold">{item.number}</h1>
              <h3 className="my-2 text-xl font-semibold text-secondary">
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
export default Impact;
