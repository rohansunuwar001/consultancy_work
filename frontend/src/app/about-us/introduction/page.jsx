"use client";

import Loading from "@/app/loading";
import dynamic from "next/dynamic";

const MainIntro = dynamic(
  () => import("./../../../components/about-us/introduction/MainIntro"),
  {
    loading: () => <Loading />,
  },
);

const Introduction = () => {
  return (
    <div>
      <MainIntro />
    </div>
  );
};

export default Introduction;
