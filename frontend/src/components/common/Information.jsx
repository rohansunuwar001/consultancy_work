import Image from "next/image";

function Information({ title, subtitle, src }) {
  return (
    <div className="flex flex-col items-start rounded-2xl bg-white p-4 shadow-md">
      <div className="relative mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
        <Image src={src} alt="icon" width={20} height={20} />
      </div>
      <h5 className="text-sm font-semibold text-gray-800 sm:text-[1.125rem]">
        {title}
      </h5>
      <p className="mt-1 text-xs text-gray-600 sm:text-[0.75rem]">{subtitle}</p>
    </div>
  );
}

export default Information;
