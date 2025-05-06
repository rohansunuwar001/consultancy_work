"use client";

import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import HeroButtons from "./HeroButtons";

const Hero = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2700,
  };

  return (
    <div className="overflow-hidden">
      <Slider {...settings}>
        {/* Slide 1 */}
        <div className="relative flex justify-center items-center w-screen h-screen md:h-[600px]">
          <Image
            src="/home/hero/firstimage.png"
            alt="Firstimage"
            fill
            className="object-cover w-full h-full"
            priority
          />
          <div className="absolute inset-0 flex flex-col mt-5 items-center justify-center text-white text-center px-4">
            <h2 className="text-[36px] md:text-[64px] font-bold mb-6 leading-tight font-montserrat">
              Embark on Your{" "}
              <span className="text-primary">
                Global <br /> Education
              </span>{" "}
              Adventure Today
            </h2>
            <p className="mb-10 text-[16px]">
              Unlock a world of opportunities by studying abroad. Let us guide
              you through every step of your educational journey.
            </p>
            <HeroButtons />
          </div>
        </div>

        {/* Slide 2 */}
        <div className="relative flex justify-center items-center w-screen h-screen md:h-[600px]">
          <Image
            src="/home/hero/secondimage.png"
            alt="Secondimage"
            fill
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-[36px] md:text-[64px] font-bold mb-6 leading-tight font-montserrat">
              "Begin Your Journey to the <br /> World's{" "}
              <span className="text-primary">Top Universities </span> Today!"
            </h2>
            <p className="mb-10 text-[16px]">
              Unlock a world of opportunities by studying abroad. Let us guide
              you through every step of your educational journey.
            </p>
            <HeroButtons />
          </div>
        </div>

        {/* Slide 3 */}
        <div className="relative flex justify-center items-center w-screen h-screen md:h-[600px]">
          <Image
            src="/home/hero/thirdimage.png"
            alt="Thirdimage"
            fill
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-[36px] md:text-[64px] font-bold mb-6 leading-tight font-montserrat">
              "Start Your Journey to{" "}
              <span className="text-primary">
                Mastering <br /> Global Languages{" "}
              </span>{" "}
              Today!"
            </h2>
            <p className="mb-10 text-[16px]">
              Unlock a world of opportunities by studying abroad. Let us guide
              you through every step of your educational journey.
            </p>
            <HeroButtons />
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Hero;
