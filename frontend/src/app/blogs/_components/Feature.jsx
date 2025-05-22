import { featurePhoto, insights } from "@/app/data/blogs/insights";
import Image from "next/image";

function Feature() {
  return (
    <div className="grid grid-cols-1 grid-rows-1 items-center gap-8 lg:grid-cols-5 lg:grid-rows-1">
      <Image
        src={featurePhoto}
        className="lg:col-span-3"
        layout="responsive"
        alt="feature"
        width={1200}
        height={800}
      />
      <div className="self-start p-2 sm:p-8 lg:col-span-2">
        <p className="bg-primary rounded-md p-4 text-center font-semibold text-white">
          Insights for Your Educational Journey
        </p>

        <ul className="list-disc space-y-2 p-5">
          {insights.map((item, index) => {
            return <li key={index}>{item}</li>;
          })}
        </ul>
      </div>
    </div>
  );
}

export default Feature;
