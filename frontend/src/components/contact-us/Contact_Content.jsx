"use client"
import React from "react";
import dynamic from "next/dynamic";
import Loading from "@/app/loading";

const ContactandJoinComm = dynamic(() => import("@/components/common/ContactandJoinComm")
  , {
    loading: () => <Loading />
  })

const ContactandJoinDes = dynamic(() => import("@/components/common/ContactandJoinDes"), {
  loading: () => <Loading />
}
)

const ContactandJoinDetails = dynamic(() => import("@/components/common/ContactandJoinDetails"), {
  loading: () => <Loading />
}
)


const FormSection = dynamic((params) => import('@/components/contact-us/FormSection'),
  {
    loading: () => <Loading />
  }
)

const Contact_Content = () => {
  const title = `“ Connect With Our Team”`;
  const highlightIndexes = [0, 3, 4, 5];

  const description = `Got a question? Need a hand? We’d love to help! Just send us a message or fill out the form — one of our team members will
  reach out to you soon, no strings attached.`;

  const detailsComandJoin = [
    {
      id: 1,
      title: "Opening Hour",
      description: "Monday to Friday: 10:00 AM - 6:00 PM",
      image: "/Clock.png",
    },
    {
      id: 2,
      title: "Contact Number",
      description: "+977 4566455, 01 4457736",
      image: "/Phone.png",
    },
    {
      id: 3,
      title: "Email",
      description: "info@tech.edu.np",
      image: "/Gmail.png",
    },
    {
      id: 4,
      title: "Address",
      description:
        "Basantapur Road, Ward No. 12, Sundarbasti, Kathmandu 44600, Bagmati Province, Nepal",
      image: "/Location.png",
    },
  ];

  const imagesection = [
    { id: 1, image: "/fb.svg" },
    { id: 2, image: "/insta.svg" },
    { id: 3, image: "/twitter.svg" },
    { id: 4, image: "/yt.svg" },
    { id: 5, image: "/gmail.svg" },
  ];

  return (
    <section className="main-container my-5 px-1 lg:px-20">
      <div className="inner-container mx-4 flex flex-col justify-center lg:flex-row xl:px-8">
        {/* Left Side - Content */}
        <div className="left-side flex-1">
          <ContactandJoinComm
            title={title}
            highlightIndexes={highlightIndexes}
          />
          <ContactandJoinDes description={description} />
          <ContactandJoinDetails
            detailsComandJoin={detailsComandJoin}
            imagesection={imagesection}
          />
        </div>

        {/* Right Side - Form */}
        <FormSection />
      </div>
      <div className="map-section mx-4 pb-[5em] sm:pb-[10em] xl:px-8">
        <div className="title text-3xl font-semibold">
          <h2>Visit Us at Our Office :</h2>
        </div>
        <div className="map-area mt-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.0195784040366!2d85.34167071163961!3d27.71668177607782!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb190028abb2a5%3A0xa3be57230491f1f7!2sN9%20Solution%20(Nnine%20Solution)!5e0!3m2!1sen!2snp!4v1747808036000!5m2!1sen!2snp"
            width="600"
            height="450"
            allowFullScreen="allowFullScreen"
            className="h-[40rem] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact_Content;
