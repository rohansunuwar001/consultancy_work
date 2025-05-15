"use client";
import { ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { useAppContext } from "../context/AppContext";

export const NavigationMenu = ({ items, level = 0 }) => {
  const [openItemIndex, setOpenItemIndex] = useState(null);
  const { isNavOpen, setIsNavOpen } = useAppContext();

  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setOpenItemIndex(null);
      }
    };

    // Use 'touchstart' for better mobile responsiveness, but keep 'mousedown' for broader compatibility
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [containerRef]);

  // Function to calculate margin based on the level
  const getMarginLeft = () => {
    return `${level * 8}px`; // Adjust '8px' to your desired indentation
  };

  return (
    <ul ref={containerRef}>
      {items.map((item, index) => (
        <li key={index} className="mb-2">
          {item.href ? (
            <div className="flex items-center">
              {item.image && (
                <Image
                  style={{ marginLeft: getMarginLeft() }}
                  src={item.image}
                  alt="flags"
                  width={200}
                  height={100}
                  className="h-[1rem] w-[2rem]"
                />
              )}
              <Link
                onClick={() => setIsNavOpen(false)} // Close nav on link click
                href={item.href || "#"}
                className={`text-black ${
                  level == 0 ? "text-[1rem]" : "text-[0.875rem]"
                }`}
                style={{ marginLeft: getMarginLeft() }} // Apply dynamic margin
              >
                {item.label}
              </Link>
            </div>
          ) : (
            <div>
              <button
                className={`flex w-full items-center text-[1rem] ${
                  level == 0 ? "text-[1rem]" : "text-[0.875rem]"
                }`}
                style={{ marginLeft: getMarginLeft() }} // Apply dynamic margin
                onMouseDown={() =>
                  setOpenItemIndex(index === openItemIndex ? null : index)
                }
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    size={15}
                    className={`transition-transform duration-200 ${
                      openItemIndex === index ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>
              {openItemIndex === index && item.children && (
                <div
                  className={`opacity-100 transition-all duration-300 ease-in-out`}
                >
                  <NavigationMenu items={item.children} level={level + 1} />
                </div>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};
