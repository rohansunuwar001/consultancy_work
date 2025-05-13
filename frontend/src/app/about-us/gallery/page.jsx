"use client";

import dynamic from "next/dynamic";
import Loading from "./../../loading";

const GalleryBanner = dynamic(
  () => import("@/components/about-us/gallery/GalleryBanner"),
  {
    loading: () => <Loading />, // Fallback UI
  },
);

const Gallery = () => {
  return (
    <div>
      <GalleryBanner />
    </div>
  );
};

export default Gallery;
