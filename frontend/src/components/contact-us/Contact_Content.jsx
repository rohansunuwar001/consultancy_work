import React from 'react';
import ContactandJoinComm from '../common/ContactandJoinComm';
import ContactandJoinDes from '../common/ContactandJoinDes';
import ContactandJoinDetails from '../common/ContactandJoinDetails';
import FormSection from './FormSection';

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
      image: '/Clock.png',
    },
    {
      id: 2,
      title: "Contact Number",
      description: "+977 4566455, 01 4457736",
      image: '/Phone.png',
    },
    {
      id: 3,
      title: "Email",
      description: "info@tech.edu.np",
      image: '/Gmail.png',
    },
    {
      id: 4,
      title: "Address",
      description: "Basantapur Road, Ward No. 12, Sundarbasti, Kathmandu 44600, Bagmati Province, Nepal",
      image: '/Location.png',
    },
  ];

  const imagesection = [
    { id: 1, image: '/fb.svg' },
    { id: 2, image: '/insta.svg' },
    { id: 3, image: '/twitter.svg' },
    { id: 4, image: '/yt.svg' },
    { id: 5, image: '/gmail.svg' },
  ];

  return (
    <section className="main-container my-5 px-5">
      <div className="inner-container flex flex-col lg:flex-row justify-center gap-1 mx-20">
        {/* Left Side - Content */}
        <div className="left-side flex-1">
          <ContactandJoinComm title={title} highlightIndexes={highlightIndexes} />
          <ContactandJoinDes description={description} />
          <ContactandJoinDetails detailsComandJoin={detailsComandJoin} imagesection={imagesection} />
        </div>

        {/* Right Side - Form */}
        <div className="right-side flex-1 rounded-lg shadow-md">
          <FormSection />
        </div>
      </div>
    </section>
  );
};

export default Contact_Content;
