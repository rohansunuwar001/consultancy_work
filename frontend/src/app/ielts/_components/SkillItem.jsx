import Image from "next/image";

const SkillItem = ({ imageSrc, title, description }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="relative mt-1 h-8 w-8">
        <Image
          src={imageSrc}
          alt={title}
          width={32}
          height={32}
          className="object-contain"
        />
      </div>
      <div className="flex-1 pl-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-1 text-[0.75rem] text-[#828282]">{description}</p>
      </div>
    </div>
  );
};

export default SkillItem;
