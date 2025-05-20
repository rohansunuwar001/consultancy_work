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
    <section className="main-container my-5 px-1 lg:px-20">
      <div className="inner-container flex flex-col lg:flex-row justify-center mx-4 xl:px-8">
        {/* Left Side - Content */}
        <div className="left-side flex-1">
          <ContactandJoinComm title={title} highlightIndexes={highlightIndexes} />
          <ContactandJoinDes description={description} />
          <ContactandJoinDetails detailsComandJoin={detailsComandJoin} imagesection={imagesection} />
        </div>

        {/* Right Side - Form */}
          <FormSection />
      
      </div>
      <div className="map-section mx-4 xl:px-8">
        <div className="title text-3xl font-semibold">
          <h2>Visit Us at Our Office :</h2>
        </div>
        <div className="map-area mt-5 ">
         <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d624.3808649783973!2d85.3440149831949!3d27.716312156760686!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a0eab76e1f%3A0x8132748f05a2449c!2s99%20Shop%20Chabahil!5e0!3m2!1sen!2snp!4v1747733431981!5m2!1sen!2snp" width="600" height="450"  className='border-0 w-full h-[40rem]' allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact_Content;
