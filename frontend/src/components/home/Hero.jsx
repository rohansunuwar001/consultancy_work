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
    speed: 1000, // Increased from 200 to 1000ms for slower transition
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000, // Increased from 2700 to 5000ms (5 seconds per slide)
    fade: true, // Adds smooth fade transition instead of slide
    cssEase: "cubic-bezier(0.645, 0.045, 0.355, 1)", // Smooth easing function
    pauseOnHover: false, // Continue autoplay when hovering
  };

  const images = [
    {
      src: "/home/hero/firstimage.png",
      alt: "Global Education Adventure",
      title: "Embark on Your Global Education Adventure Today",
      highlight: "Global Education",
    },
    {
      src: "/home/hero/secondimage.png",
      alt: "Top Universities",
      title: "Begin Your Journey to the World's Top Universities Today!",
      highlight: "Top Universities",
    },
    {
      src: "/home/hero/thirdimage.png",
      alt: "Mastering Global Languages",
      title: "Start Your Journey to Mastering Global Languages Today!",
      highlight: "Mastering Global Languages",
    },
  ];

  return (
    <div className="overflow-hidden">
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index} className="relative h-screen w-screen md:h-[600px]">
            <img
              src={image.src}
              alt={image.alt}
              className="absolute h-full w-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
            <div className="relative z-10 flex h-full flex-col items-center justify-center bg-black/40 px-4 text-center text-white">
              <h2 className="font-montserrat mb-6 text-[36px] leading-tight font-bold md:text-[64px]">
                {image.title.split(image.highlight)[0]}
                <span className="text-primary"> {image.highlight} </span>
                {image.title.split(image.highlight)[1]}
              </h2>
              <p className="mb-10 text-[16px]">
                Unlock a world of opportunities by studying abroad. Let us guide
                you through every step of your educational journey.
              </p>
              <HeroButtons />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Hero;
