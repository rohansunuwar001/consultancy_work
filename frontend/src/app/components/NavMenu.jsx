"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function NavMenu({ items, level = 0, image = 0 }) {
  const [openItemIndex, setOpenItemIndex] = useState(null);
  console.log(level);
  return (
    <ul
      className={`${image == 1 ? "grid grid-cols-6" : "flex"}  ${
        level !== 0 ? " min-w-[20em]" : "w-full"
      } h-full items-center justify-between  ${
        level == 1 ? "flex-col items-start" : ""
      } ${level == 2 ? "flex-col items-start" : ""}`}
    >
      {items.map((item, index) => (
        <li key={index} className=" mb-2">
          {item.href ? (
            <div
              className={`${
                item.image ? "grid grid-cols-6 grid-row-2" : "flex items-center"
              } `}
            >
              {!item.image && level == 1 && <ChevronRight />}
              {!item.image && level == 2 && <ChevronRight />}

              <div
                className={`${
                  item.image ? "flex items-center" : "flex items-center" // Ensured it's flex even with image
                } `}
              >
                {item.image && (
                  <Image
                    alt="flags"
                    src={item.image}
                    width={80} // Adjusted width for better alignment
                    height={80} // Adjusted height for better alignment
                    className="mr-2" // Add some right margin for spacing
                  ></Image>
                )}
                <Link
                  href={item.href || "#"}
                  className={` text-blue-600 hover:underline block text-[1em] whitespace-nowrap flex-shrink-0`}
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
                className={`text-[1 rem] flex items-center w-full ${
                  level == 1 ? "flex-col items-start" : ""
                } whitespace-nowrap`}
              >
                {level === 0 && (
                  <>
                    <span> {item.label}</span>
                    <ChevronDown size={10} />
                  </>
                )}
                {level == 1 && (
                  <div className="flex">
                    <ChevronRight />
                    <span> {item.label}</span>
                  </div>
                )}
                {level == 2 && (
                  <div className="flex">
                    <ChevronRight />
                    <span> {item.label}</span>
                  </div>
                )}
              </button>
              {openItemIndex === index && item.children && (
                <div
                  className={`absolute top-[4.25rem] ${
                    level == 1 ? "left-full" : ""
                  } ${level == 2 ? "left-full" : ""}`}
                >
                  <NavMenu
                    items={item.children}
                    level={level + 1}
                    image={item.childrenHasImage ? "1" : "0"}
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
