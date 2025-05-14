import PhotonPoints from "@/components/common/PhotonPoints";
import TitleDesc from "@/components/common/TitleDesc";
import React from "react";

const Apart = () => {
  const title = "What Sets Us Apart!";
  const description =
    "Our unique approach combines expertise, technology, and personalized care to deliver exceptional results.";
  const image = "/ourstory1.png";
  const ptitle = [
    {
      id: `1`,
      title: "Expert Consultants",
      ppoints:
        "Our team consists of former university admissions officers, education specialists, and international student advisors with decades of combined experience.",
      img: "/ec.png",
    },
    {
      id: `2`,
      title: "Personalized Approach",
      ppoints:
        "We develop tailored strategies for each student, considering their unique academic background, career goals, and personal circumstances.",
      img: "/pa.png",
    },
    {
      id: `3`,
      title: "Global Network",
      ppoints:
        "Our extensive network of university partnerships and alumni connections provides unique insights and opportunities for our students.",
      img: "/ga.png",
    },
    {
      id: `4`,
      title: "Continuous Support",
      ppoints:
        "We support students from consultation to admission, ensuring they stay confident, informed, and empowered.",
      img: "/cs.png",
    },
  ];
  return (
    <div className="bg-[#fff]">
      <TitleDesc title={title} description={description} />
      <PhotonPoints image={image} ptitle={ptitle} />
    </div>
  );
};

export default Apart;
