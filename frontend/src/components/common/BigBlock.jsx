import React from "react";

const BigBlock = ({ bgblockdata }) => {
  return (
    <div className="w-full px-4 py-8">
      <div className="flex flex-col items-center justify-center p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xl:grid-cols-4 gap-15 justify-items-center">
          {bgblockdata.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col items-center justify-center gap-3 py-12 px-6 sm:px-10 md:px-15 bg-[#f7f7f7] shadow-xl rounded-2xl text-center transition-all duration-300 hover:shadow-[0_0_25px_5px_rgba(251,86,7,0.5)] w-full max-w-[300px]"
            >
              <p className="text-2xl sm:text-3xl font-bold text-[#FB5607] transition-all duration-300 group-hover:text-4xl">
                {item.data}
              </p>
              <h3 className="text-base sm:text-lg md:text-lg text-[#353535] transition-all duration-300 group-hover:text-xl">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BigBlock;
