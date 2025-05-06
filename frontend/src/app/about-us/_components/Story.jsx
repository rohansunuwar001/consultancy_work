import Image from "next/image";
import React from "react";

const Story = () => {
  const storydata = [
    {
      id: 1,
      des: `Founded in 2015 by Dr. Emma Richardson and Michael Chen, UniverQuest was born from a shared vision to transform how students approach international education. Having experienced firsthand the challenges of navigating complex university applications and visa processes, our founders committed to creating a service that provides clarity, personalization, and genuine care.

What began as a small consultancy in London has grown into a global network with offices across three continents. Our journey has been defined by the success stories of thousands of students who found their academic path with our guidance.

Today, UniverQuest stands as a leader in educational consulting, combining technological innovation with human expertise to deliver exceptional results for students worldwide. Our mission remains unchanged: to empower every student to achieve their full potential through transformative educational experiences.`,
      img: "/ourstory1.png",
    },
  ];

  return (
    <div className="bg-[#f7f7f7] py-10 px-4">
      <div className="max-w-screen-2xl mx-auto flex flex-col xl:flex-row gap-10 md:gap-20 items-center">
        {/* Text Section */}
        <div className="flex-1 space-y-8">
          <div className="border-l-4 border-[#fb5607] pl-4.5">
            <h1 className="text-4xl font-semibold text-[#284B63]">Our Story</h1>
            <h3 className="opacity-50 text-xl">Who are we?</h3>
          </div>
          <div className="text-[#333] text-lg sm:text-xl space-y-4 text-justify max-w-prose">
            {storydata[0].des.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="flex-1 w-full max-w-[720px]">
          <div className="relative w-full aspect-video sm:aspect-[16/10]">
            <Image
              src={storydata[0].img}
              alt="UniverQuest founders and student success journey"
              fill
              className="rounded-lg object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 700px"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Story;
