"use client";

import { useRouter } from "next/navigation";

const Hero = () => {
    const router = useRouter();
  return (
    <div className="relative h-[300px] w-full bg-[url('/financial-assistance/heroimg.jpg')] bg-cover bg-center bg-no-repeat md:h-[420px]">
      <div className="absolute top-1/2 left-4 max-w-[90%] -translate-y-1/2 transform sm:left-6 sm:max-w-[80%] sm:pl-3 md:left-8">
        <h1 className="font-montserrat text-primary border-primary border-l-3 pl-3 text-[28px] leading-tight font-bold sm:text-[36px] md:text-[48px]">
          Financial Support <span className="text-white">for Your</span>{" "}
          International Education
        </h1>
        <p className="border-primary border-l-3 pl-3 text-[14px] font-normal text-white md:text-[16px]">
          Expert guidance to make your education dreams financially accessible,{" "}
          <br />
          no matter your background
        </p>
        <button onClick={() => router.push("contact-us")} className="px-7 py-3 mt-4 text-white bg-primary rounded-sm cursor-pointer hover:bg-primary/90">Explore Financial Option</button>
      </div>
    </div>
  );
};
export default Hero;
