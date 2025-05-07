"use client";

import { ChevronDown, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function NavMenu({ items, level = 0 }) {
  const [openItemIndex, setOpenItemIndex] = useState(null);
  console.log(level);
  return (
    <ul
      className={`flex border-4 w-full h-full items-center justify-between border-blue-600 ${
        level == 1 ? "flex-col items-start" : ""
      } ${level == 2 ? "flex-col items-start" : ""}`}
    >
      {items.map((item, index) => (
        <li key={index} className="border mb-2">
          {item.href ? (
            <div
              className={`${
                item.image ? "grid grid-cols-6 grid-row-2" : "flex items-center"
              } `}
            >
              {!item.image && level == 1 && <ChevronRight />}
              {!item.image && level == 2 && <ChevronRight />}
              <div className="flex">
                {item.image && (
                  <Image src={item.image} alt="logo" width={50} height={50} />
                )}
                <Link
                  href={item.href || "#"}
                  className={`text-blue-600 hover:underline block text-[1 rem]`}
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
                }`}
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
                  <NavMenu items={item.children} level={level + 1} />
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
