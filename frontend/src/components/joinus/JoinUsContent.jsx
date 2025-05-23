"use client";

import React from 'react'
import dynamic from 'next/dynamic';
import Loading from '@/app/loading';

const ContactandJoinComm = dynamic(() => import("@/components/common/ContactandJoinComm")
,{
  loading: () => <Loading />
})

const ContactandJoinDes = dynamic(() => import("@/components/common/ContactandJoinDes") ,{
  loading: () => <Loading />
}
)

const ContactandJoinDetails = dynamic(() => import("@/components/common/ContactandJoinDetails") ,{
  loading: () => <Loading />
}
)

const JoinUsForm = dynamic(() => import("@/components/joinus/JoinUsForm"),{
  loading: () => <Loading />
})

const JoinUsContent = () => {
  const title = `Find Out If You're Eligible to Study Abroad !`;
  const highlightIndexes = [4];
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

  const description = `“Studying abroad opens doors to global experiences, cultural immersion, and invaluable learning beyond the classroom.”`;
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
        <JoinUsForm />
      </div>
    </section>
   
  )
}

export default JoinUsContent
