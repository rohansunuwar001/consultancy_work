import Image from "next/image";

function StudentReviewCard({ image, name, alt, score, reviews }) {
  return (
    <div className="flex flex-col gap-6 rounded-md bg-white px-6 py-8">
      <div className="flex items-center gap-2">
        <div>
          <Image
            src={image}
            alt={alt}
            width={32}
            height={32}
            className="h-10 w-10"
          />
        </div>
        <div className="flex flex-col">
          <p>{name}</p>
          <p className="text-xs">IELTS Score {score}</p>
        </div>
      </div>
      <div>
        <p className="text-lighttext text-xs">{reviews}</p>
      </div>
    </div>
  );
}

export default StudentReviewCard;
