import React from 'react';

const ContactandJoinDes = ({ description }) => {
  return (
    <div className="w-full lg:w-[550px] my-4">
      <div className="max-w-3xl">
        <h4 className="text-sm sm:text-base md:text-lg font-normal leading-relaxed text-[#284B63]">
          {description}
        </h4>
      </div>
    </div>
  );
};

export default ContactandJoinDes;
