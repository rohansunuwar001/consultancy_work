const Hero = () => {
  return (
    <div className="relative bg-[url('/career-counselling/heroimg.jpg')] bg-center bg-cover bg-no-repeat w-full h-[300px] md:h-[420px]">
      <div className="absolute top-1/2 transform -translate-y-1/2 left-4 sm:left-6 md:left-8 border-l-3 pl-2 sm:pl-3 border-primary max-w-[90%] sm:max-w-[80%]">
        <h1 className="font-montserrat font-bold text-primary text-[28px] sm:text-[36px] md:text-[48px] leading-tight">
          Career Counselling <span className="text-white">Services</span>
        </h1>
        <p className="text-white text-[14px] sm:text-[16px] md:text-[18px] font-normal mt-2">
          Expert guidance to help you make informed{" "}
          <span className="text-primary">
            career decisions and achieve your professional goals
          </span>
        </p>
      </div>
    </div>
  );
};
export default Hero;
