"use client";
import TitleDesc from "../common/TitleDesc";
import Slider from "react-slick";

const students = [
  {
    photo: "/home/testimonial/sameer.jpg",
    name: "Sameer Ghising",
    university: "Harvard University",
    testimonial:
      '"UniverQuest made my visa process completely stress-free! Their flawless documentation and expert support ensured everything went smoothly."',
  },
  {
    photo: "/home/testimonial/aisha.jpg",
    name: "Aisha Patel",
    university: "Stanford University",
    testimonial:
      '"UniverQuest turned my study abroad dream into reality! Their guidance was spot-on, and the entire process was seamless. I couldn’t have asked for better support!"',
  },
  {
    photo: "/home/testimonial/emily.jpg",
    name: "Emily Chen",
    university: "MIT",
    testimonial:
      '"Thanks to UniverQuest, I got into my dream program without any stress! The team was incredibly knowledgeable and supportive every step of the way."',
  },
];

const Testimonial = () => {
  const settings = {
    infinite: true,
    speed: 8000,
    slidesToShow: 3, // Show 3 on large screens
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024, // below 1024px
        settings: {
          slidesToShow: 1, // Show 1 on tablets/mobiles
        },
      },
    ],
  };

  return (
    <div className="mt-20 overflow-hidden bg-red-600 pb-18">
      <TitleDesc
        title="Testimonials"
        description="What our students say about us!"
      />

      {/* Slider starts here */}
      <Slider {...settings}>
        {students.map((student, index) => (
          <div key={index} className="px-8">
            <div className="rounded-xl bg-white p-5 shadow-xl">
              <div className="flex items-center gap-4">
                <img
                  src={student.photo}
                  alt={student.name}
                  className="size-14 rounded-full"
                />
                <div>
                  <h3 className="font-merriweather text-primary mt-4 text-xl font-extrabold">
                    {student.name}
                  </h3>
                  <p className="text-secondary font-semibold">
                    {student.university}
                  </p>
                </div>
              </div>

              <div className="my-4 flex items-center">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <img
                      key={i}
                      src="/home/testimonial/staricon.png"
                      alt="star-icon"
                      className="h-5 w-5"
                    />
                  ))}
              </div>

              <p className="text-lighttext mt-2">{student.testimonial}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Testimonial;
