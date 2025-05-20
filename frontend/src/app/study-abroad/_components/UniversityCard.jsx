import { Crown, Trophy } from "lucide-react";
import Image from "next/image";

function UniversityCard({ name, location, image, alt, rank }) {
  return (
    <div className="rounded-md shadow-lg">
      <Image
        src={image}
        alt={alt}
        width={1200}
        height={800}
        className="h-auto w-full"
      />

      <div className="flex flex-col gap-2 p-2 sm:p-8">
        <p className="text-lg font-semibold">{name}</p>
        <p className="text-lighttext text-sm">{location}</p>
        <div className="flex items-center gap-2">
          <Crown size={20} />
          <p className="text-lighttext text-sm">Ranked #{rank} Globally</p>
        </div>
      </div>
    </div>
  );
}

export default UniversityCard;
