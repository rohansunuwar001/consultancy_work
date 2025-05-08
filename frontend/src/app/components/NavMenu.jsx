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
      className={`z-200 flex bg-white ${
        level !== 0 ? " min-w-[15em]" : "w-full"
      } h-full items-center justify-between ${
        level == 1 ? "md:p-[1.5rem] p-[1rem] flex-col items-start" : ""
      } ${level == 2 ? "md:p-[1.5rem] p-[1rem] flex-col items-start" : ""}`}
    >
      {items.map((item, index) => (
        <li
          key={index}
          className="md:text-[1rem] sm:text-[.75rem] border-b-2 cursor-pointer mb-1"
        >
          {item.href ? (
            <div className={`flex items-center`}>
              {/* Hide ChevronRight for items with href (leaf nodes) */}
              {!item.image && level == 1 && (
                <ChevronRight className={`${item.href ? "opacity-0" : ""}`} />
              )}
              {!item.image && level == 2 && (
                <ChevronRight className={`${item.href ? "opacity-0" : ""}`} />
              )}

              <div
                className={`space-x-2 space-y-1 ${
                  item.image ? "flex items-center" : "flex items-center"
                } `}
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt="flag"
                    width={70}
                    height={70}
                    className="w-[4rem] h-[2rem]"
                  />
                )}
                <Link
                  href={item.href || "#"}
                  className={`  block text-[1em] whitespace-nowrap flex-shrink-0`}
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
                className={`md:text-[1rem] sm:text-[.75rem] cursor-pointer text-[1rem] flex items-center w-full ${
                  level == 1 ? "flex-col items-start" : ""
                } whitespace-nowrap`}
              >
                {level === 0 && (
                  <>
                    <span>{item.label}</span>
                    <ChevronDown />
                  </>
                )}
                {level == 1 && (
                  <div className="flex">
                    <ChevronRight />
                    <span>{item.label}</span>
                  </div>
                )}
                {level == 2 && (
                  <div className="flex">
                    <ChevronRight />
                    <span>{item.label}</span>
                  </div>
                )}
              </button>
              {openItemIndex === index && item.children && (
                <div
                  className={`absolute top-[4.25rem] ${
                    level == 1 ? "left-full top-[0]" : ""
                  } ${level == 2 ? "left-full  top-[0]" : ""}`}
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
