"use client";

import dynamic from "next/dynamic";
import Loading from "./../../app/loading";

const Hero = dynamic(() => import("./_components/Hero"), {
  loading: () => <Loading />,
});
const Comprehensive = dynamic(() => import("./_components/Comprehensive"), {
  loading: () => <Loading />,
});
const AssistanceProcess = dynamic(
  () => import("./_components/AssistanceProcess"),
  {
    loading: () => <Loading />,
  },
);
const FinancialPartners = dynamic(
  () => import("./_components/FinancialPartners"),
  {
    loading: () => <Loading />,
  },
);
const Impact = dynamic(() => import("./_components/Impact"), {
  loading: () => <Loading />,
});
const SuccessStories = dynamic(() => import("./_components/SuccessStories"), {
  loading: () => <Loading />,
});

const FinanceAssistance = () => {
  return (
    <div className="pb-[4em] sm:pb-[8em]">
      <Hero />
      <Comprehensive />
      <AssistanceProcess />
      <FinancialPartners />
      <Impact />
      <SuccessStories />
    </div>
  );
};

export default FinanceAssistance;
