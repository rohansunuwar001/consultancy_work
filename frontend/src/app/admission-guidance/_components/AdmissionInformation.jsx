import Image from "next/image";

function AdmissionInformation({ title, subtitle, src, list, tickSrc }) {
  return (
    <div className="bg-background flex flex-col items-start rounded-2xl p-4 shadow-md">
      <div className="relative mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-orange-100">
        <Image src={src} alt="icon" width={20} height={20} />
      </div>
      <h5 className="text-sm font-semibold text-gray-800 sm:text-[1.125rem]">
        {title}
      </h5>
      <p className="mt-1 text-xs text-gray-600 sm:text-[0.75rem]">{subtitle}</p>
      <ul className="mt-1 list-none pl-4">
        {" "}
        {/* Remove default list styles */}
        {list.map((item, index) => (
          <li
            className="relative pl-4 text-[.5625rem] text-gray-600"
            key={index}
          >
            <div className="absolute top-0.5 left-0 h-4 w-4">
              {tickSrc && (
                <Image src={tickSrc} alt="bullet" width={8} height={8} />
              )}
            </div>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdmissionInformation;
