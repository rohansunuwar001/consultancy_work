import React from "react";

const BookButton = ({ btnText }) => {
  return (
    <div>
      <button
        type="button"
        className="rounded border border-[#fb5607] bg-[#fb5607] px-6 py-4 text-xl text-white transition-all duration-300 ease-in-out hover:rounded-none hover:bg-transparent hover:text-[#fb5607]"
      >
        {btnText}
      </button>
    </div>
  );
};

export default BookButton;
