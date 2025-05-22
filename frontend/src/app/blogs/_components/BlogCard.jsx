"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

const BlogCard = ({
  image,
  alt,
  title,
  description,
  date,
  readTime,
  className = "",
  id,
}) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/blogs/${id}`);
  };

  return (
    <div
      className={`overflow-hidden rounded-lg bg-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg ${className}`}
    >
      <div className="relative h-48 w-full">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="mb-2 line-clamp-2 text-lg font-semibold">{title}</h3>
        <p className="text-lighttext mb-4 line-clamp-2 text-sm">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">{date}</span>
        </div>
        <button
          onClick={handleClick}
          className="bg-primary hover:text-primary hover:border-primary mx-auto mt-3 flex w-full cursor-pointer items-center justify-center gap-1 rounded-md border px-5 py-3 text-sm font-medium text-white transition-colors hover:border hover:bg-white"
        >
          {readTime}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default BlogCard;
