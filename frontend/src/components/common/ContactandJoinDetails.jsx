import Image from 'next/image';
import React from 'react';

const ContactandJoinDetails = ({ imagesection, detailsComandJoin }) => {
  return (
    <div className="contact-join-container">
      <div className="contact-inner-container">
        <div className="contact-details">
          {detailsComandJoin?.map((item, index) => (
            <div key={index} className="flex justify-start items-center flex-row gap-3 p-2">
              <div className="icon items-start">
                <Image src={item.image} width={18} height={18} alt={item.title || 'icon'} className="object-cover" />
              </div>
              <div className="info flex flex-col items-start">
                <h3>{item.title}</h3>
                <p className="w-[280px]">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="social-section">
          <h2>Follow us on:</h2>
          <div className="social-icons flex gap-4 mt-2">
            {imagesection?.map((item, index) => (
              <div key={index}>
                <Image src={item.image} width={18} height={18} alt="social-icon" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactandJoinDetails;
