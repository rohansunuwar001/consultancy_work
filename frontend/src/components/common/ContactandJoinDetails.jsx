import Image from 'next/image';
import React from 'react';

const ContactandJoinDetails = ({ imagesection, detailsComandJoin }) => {
  return (
    <div className="w-full lg:w-[550px] mt-6">
      <div className="flex flex-col gap-6">
        {/* Contact Details */}
        <div className="flex flex-col gap-4">
          {detailsComandJoin?.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-2 border-b border-gray-200 last:border-b-0"
            >
              <Image
                src={item.image}
                width={20}
                height={20}
                alt={item.title || 'icon'}
                className="object-contain mt-1"
              />
              <div className="flex flex-col text-sm sm:text-base">
                <h3 className="font-semibold text-[#284B63]">{item.title}</h3>
                <p className="text-gray-700 max-w-xs">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Social Icons */}
        <div className="mt-4 ml-4 flex flex-col gap-4">
          <h2 className="text-base sm:text-lg font-semibold text-[#284B63]">Follow us on:</h2>
          <div className="flex flex-wrap gap-4 mt-2">
            {imagesection?.map((item, index) => (
              <div key={index}>
                <Image
                  src={item.image}
                  width={24}
                  height={24}
                  alt="social-icon"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactandJoinDetails;
