"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function NavMenu({ items, level = 0, onCloseAll }) {
  const [openItemIndex, setOpenItemIndex] = useState(null);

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

    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [containerRef]);

  // Function to close the current menu and propagate to parents
  const handleLinkClick = () => {
    setOpenItemIndex(null); // Close the current level
    if (onCloseAll) {
      onCloseAll(); // Propagate to all parent levels
    }
  };

  return (
    <ul
      ref={containerRef}
      className={`relative z-[1000] flex scroll-auto ${
        level !== 0 ? "min-w-[15em]" : "w-full"
      } h-full items-center justify-between ${
        level == 1
          ? "flex-col items-start bg-white/95 p-[1rem] shadow-md backdrop-blur-3xl md:p-[1.5rem]"
          : ""
      } ${level == 2 ? "flex-col items-start bg-white/95 p-[1rem] shadow-md backdrop-blur-3xl md:p-[1.5rem]" : ""}`}
    >
      {items.map((item, index) => (
        <li
          key={index}
          className="mb-1 cursor-pointer no-underline hover:underline sm:text-[.75rem] md:text-[1rem]"
        >
          {item.href ? (
            // ADD MORE LEVEL FOR MORE NESTED NAVLINKS ANIMATION.RIGHT IT WORKS FOR 3 NESTED LINKS

            <div className={`flex items-center`}>
              {/* Hide ChevronRight for items with href (leaf nodes) */}
              {!item.image && level == 1 && (
                <ChevronRight className={`${item.href ? "opacity-0" : ""}`} />
              )}
              {!item.image && level == 2 && (
                <ChevronRight className={`${item.href ? "opacity-0" : ""}`} />
              )}
              {!item.image && level == 3 && (
                <ChevronRight className={`${item.href ? "opacity-0" : ""}`} />
              )}

              <div
                className={`space-y-1 space-x-2 ${
                  item.image ? "flex items-center" : "flex items-center"
                } `}
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt="flag"
                    width={70}
                    height={70}
                    className="h-[2rem] w-[4rem]"
                  />
                )}
                <Link
                  href={item.href || "#"}
                  className={`text block flex-shrink-0 text-[1em] whitespace-nowrap`}
                  onClick={handleLinkClick}
                >
                  {item.label}
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <button
                onMouseDown={() =>
                  setOpenItemIndex(index === openItemIndex ? null : index)
                }
                className={`flex w-full cursor-pointer items-center text-[1rem] sm:text-[.75rem] md:text-[1rem] ${
                  level == 1
                    ? "flex-col items-start sm:px-[0.5rem] md:px-0"
                    : ""
                } whitespace-nowrap`}
              >
                {/*INCREASE THE LEVEL HERE FOR MORE NESTED NAVLINKS */}
                {level === 0 && (
                  <>
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`transition-transform duration-300 sm:size-3 md:size-5 ${
                        openItemIndex === index ? "rotate-180" : ""
                      }`}
                    />
                  </>
                )}
                {level == 1 && (
                  <div className="flex items-center">
                    <ChevronRight
                      className={`transition-transform duration-300 sm:size-3 md:size-5 ${
                        openItemIndex === index ? "rotate-90" : ""
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                )}
                {level == 2 && (
                  <div className="flex items-center">
                    <ChevronRight
                      className={`transition-transform duration-300 sm:size-3 md:size-5 ${
                        openItemIndex === index ? "rotate-90" : ""
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                )}
                {level == 3 && (
                  <div className="flex items-center">
                    <ChevronRight
                      className={`transition-transform duration-300 sm:size-3 md:size-5 ${
                        openItemIndex === index ? "rotate-90" : ""
                      }`}
                    />
                    <span>{item.label}</span>
                  </div>
                )}
              </button>
              {openItemIndex === index && item.children && (
                <div
                  className={`absolute top-[4.25rem] ${
                    level == 1 ? "top-[0] left-full" : ""
                  } ${level == 2 ? "top-[0] left-full" : ""}`}
                >
                  <NavMenu
                    items={item.children}
                    level={level + 1}
                    onCloseAll={handleLinkClick}
                  />
                </div>
              )}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export default NavMenu;
