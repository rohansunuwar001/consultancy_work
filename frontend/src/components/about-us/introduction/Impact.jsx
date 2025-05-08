import BigBlock from "@/components/common/BigBlock";
import TitleDesc from "@/components/common/TitleDesc";
import React from "react";

const Impact = () => {
  const title = "Our Impact!";
  const description =
    "At UniverQuest, our impact stems from integrating expertise, advanced technology, and personalized care to achieve remarkable success for students worldwide.";
  const bgblockdata = [
    {
      id: `1`,
      title: "Students Helped",
      data: "12500",
    },
    {
      id: `2`,
      title: "Partner Universities",
      data: "150+",
    },
    {
      id: `3`,
      title: "Years of Experience",
      data: "10",
    },
    {
      id: `4`,
      title: "Success Rate",
      data: "98%",
    },
  ];
  return (
    <div className="bg-[#fff]">
      <TitleDesc title={title} description={description} />
      <BigBlock bgblockdata={bgblockdata} />
    </div>
  );
};

export default Impact;
