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
    return `${level * 8}px`; // Adjust '16px' to your desired indentation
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
                  className="w-[0.8rem] h-[0.4rem]"
                />
              )}
              <Link
                onClick={() => setIsNavOpen(!isNavOpen)}
                href={item.href || "#"}
                className={`text-blue-600   ${
                  level == 0 ? "text-[0.625rem]" : "text-[0.5rem] "
                }`}
                style={{ marginLeft: getMarginLeft() }} // Apply dynamic margin
              >
                {item.label}
              </Link>
            </div>
          ) : (
            <div>
              <button
                className={`text-[0.625rem] flex items-center w-full ${
                  level == 0 ? "text-[0.625rem]" : "text-[0.5rem] "
                }`}
                style={{ marginLeft: getMarginLeft() }} // Apply dynamic margin
                onMouseDown={() =>
                  setOpenItemIndex(index === openItemIndex ? null : index)
                }
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    size={10}
                    className={`transition-transform duration-200 ${
                      openItemIndex === index ? "rotate-180" : ""
                    }`}
                  />
                )}
              </button>
              {openItemIndex === index && item.children && (
                <div
                  className={`transition-all duration-300 ease-in-out opacity-100`}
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
