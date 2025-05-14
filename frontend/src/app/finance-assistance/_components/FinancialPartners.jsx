import TitleDesc from "@/components/common/TitleDesc";

const data = [
  { icon: "/financial-assistance/global-bank.png", name: "Global Bank" },
  {
    icon: "/financial-assistance/education-trust.png",
    name: "Education Trust",
  },
  { icon: "/financial-assistance/secure-finance.png", name: "Secure Finance" },
  { icon: "/financial-assistance/national-fund.png", name: "National Fund" },
  { icon: "/financial-assistance/merit-scholars.png", name: "Merit Scholars" },
];

const FinancialPartners = () => {
  return (
    <div>
      <TitleDesc
        title="Our Financial Partners"
        description="We collaborate with trusted financial institutions to provide you with the best funding options for your education."
      />

      <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5 p-10 mb-5">
        {data.map((partner, index) => (
          <div key={index} className="flex flex-col items-center ">
            <img src={partner.icon} alt={partner.name} className="mb-2" />
            <p className="text-center text-gray-700">{partner.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
export default FinancialPartners;
