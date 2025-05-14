import Image from "next/image";

function Countries({ src, name }) {
  return (
    <div className="flex w-full flex-col items-center p-[1em] text-[1rem]">
      <Image
        src={src}
        alt="image"
        width={50}
        height={50}
        className="h-[3em] w-[5.5em] sm:h-[2.5em] sm:w-[5em]"
      />

      <p className="text-center text-[0.875rem] md:text-[1rem]">{name}</p>
    </div>
  );
}

export default Countries;
