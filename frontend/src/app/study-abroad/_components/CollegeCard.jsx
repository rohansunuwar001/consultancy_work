import Image from "next/image";

function CollegeCard({ image, alt, title, description }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-md p-6 shadow-xl">
      <div>
        <Image alt={alt} src={image} width={40} height={40} />
      </div>
      <div className="flex flex-col items-center">
        <p className="text-lg font-semibold">{title}</p>
        <p className="text-lighttext text-center text-xs">{description}</p>
      </div>
    </div>
  );
}

export default CollegeCard;
