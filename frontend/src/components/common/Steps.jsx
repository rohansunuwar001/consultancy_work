import Image from "next/image";

function Steps({ src, title, subtitle }) {
  return (
    <div className="flex w-full flex-col items-center p-[1em] text-[1rem]">
      <Image
        src={src}
        alt="image"
        width={30}
        height={30}
        className="mb-[2em]"
      />
      <h5 className="text-[0.5625rem] md:font-semibold">{title}</h5>
      <p className="text-center text-[0.5rem] text-[#828282] md:text-[1rem]">
        {subtitle}
      </p>
    </div>
  );
}

export default Steps;
