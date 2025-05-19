import Image from "next/image";

function AvailableBatch({ text, image, alt }) {
  return (
    <div className="flex w-full flex-col rounded-md border border-[#C6C6C6] p-4">
      <div className="flex justify-between">
        <p className="text-secondary text-sm font-semibold">{text}</p>
        <div>
          <Image src={image} alt={alt} width={16} height={16} />
        </div>
      </div>
      <p className="text-lighttext text-sm">9 to 11</p>
    </div>
  );
}

export default AvailableBatch;
