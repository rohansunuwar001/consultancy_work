import TitleDesc from "../common/TitleDesc";

const data = [
    {
        title: "95%+",
        answer: "Visa Success Rate",
        description: "High success rate backed by expert guidance and flawless documentation, your visa journey made easy with UniverQuest."
    },
    {
        title: "50+",
        answer: "Expert Consulter",
        description: "Expert guidance, seamless process, and perfect documentation, your visa journey simplified with Expert Consulter."
    },
    {
        title: "300+",
        answer: "Colleges Tie-Up",
        description: "With 300+ college tie-ups, expert guidance, and flawless documentation, your admission and visa journey made easy with UniverQuest."
    },
    {
        title: "1000+",
        answer: "Successful Admissions",
        description: "Proven track record with 10,000+ successful admissions, expert guidance, and flawless documentation, your visa journey made easy with UniverQuest."
    },
    {
        title: "Flawless",
        answer: "Documentation Support",
        description: "Flawless documentation backed by expert support , ensuring a smooth and stress-free visa journey with UniverQuest."
    },
]

const WhyChooseUs = () => {
  return (
    <div>
      <TitleDesc
        title="Why Choose Us?"
        description="“Get Expert Guidance from Our Certified and Experienced Education Counselors”"
      />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 p-6 md:p-10">
            {data.map((item, index) =>(
                <div key={index} className={`bg-white shadow-lg rounded-lg p-6 md:p-10 flex flex-col items-center justify-center text-center hover:scale-110  hover:shadow-[0_0_22px_2px_rgba(251,86,7,1)]  transition-all duration-400 ease-in-out`}>
                    <h2 className="text-3xl font-bold text-primary">{item.title}</h2>
                    <h3 className="text-xl text-secondary font-semibold mt-2">{item.answer}</h3>
                    <p className="text-lighttext mt-2">{item.description}</p>
                </div>
            ))}
        </div>
    </div>
  );
};
export default WhyChooseUs;
