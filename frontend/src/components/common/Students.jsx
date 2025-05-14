import Image from "next/image";

function Students({ photo, name, university, quote }) {
  return (
    <div className="flex flex-col items-start rounded-xl bg-white p-4 shadow-md">
      <div className="justify-items flex items-center">
        <div className="relative mb-2 flex h-15 w-15 items-center justify-center">
          <Image
            src={photo}
            alt="icon"
            width={50}
            height={50}
            className="rounded-full"
          />
        </div>
        <div className="flex flex-col">
          <p className="text-[1rem]">{name}</p>
          <p className="text-[0.625em]">{university}</p>
        </div>
      </div>

      <p className="mt-1 text-[0.625em] text-[#828282]">{quote}</p>
    </div>
  );
}

export default Students;
