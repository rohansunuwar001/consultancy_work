"use client";

import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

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
    <div>
      <Slider>
        {/* Slide 1 */}
        <div className="relative flex justify-center items-center h-[600px]">
          <Image
            src="/home/hero/firstimage.png"
            alt="Firstimage"
            fill
            className="object-cover w-full h-full"
            priority
          />
          <div className="absolute inset-0 flex flex-col mt-5 items-center justify-center text-white text-center px-4">
            <h2 className="text-[40px] md:text-[64px] font-bold mb-6 leading-tight font-mo">
              Embark on Your <span className="text-primary">Global <br /> Education</span> Adventure Today
            </h2>
            <p className="mb-10 text-[16px]">
              Unlock a world of opportunities by studying abroad. Let us guide you through every step of your educational journey.
            </p>
            <div className="flex gap-8">
            <button className="bg-primary hover:bg-primary/90 cursor-pointer px-7 py-2.5 rounded-sm text-white">
              Start
            </button>
            <button className="bg-transparent hover:bg-primary/10 cursor-pointer border border-white px-6 py-2 rounded-sm text-white">
              Learn More
            </button>
            </div>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="relative flex justify-center items-center h-[600px]">
          <Image
            src="/home/hero/secondimage.png"
            alt="Secondimage"
            fill
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-[40px] md:text-[64px] font-bold mb-4">Explore Our Products</h2>
            <p className="mb-6 max-w-2xl text-lg">Quality you can trust.</p>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full text-white">
              Shop Now
            </button>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="relative flex justify-center items-center h-[600px]">
          <Image
            src="/home/hero/thirdimage.png"
            alt="Thirdimage"
            fill
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
            <h2 className="text-[40px] md:text-[64px] font-bold mb-4">Join Our Community</h2>
            <p className="mb-6 max-w-2xl text-lg">Be part of something great.</p>
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-full text-white">
              Sign Up
            </button>
          </div>
        </div>
      </Slider>
    </div>
  );
};

export default Hero;
