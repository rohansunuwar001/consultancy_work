import { navigationItems } from "../data/navigation";
import NavMenu from "./NavMenu";

function Nav() {
  return (
    <div className="z-30 mx-auto grid h-[4.25em] max-w-[1900px] grid-cols-12 bg-white shadow-md">
      {/* Added background and shadow */}
      <div className="z-30 col-span-1 flex items-center justify-center bg-white text-[1rem] font-semibold sm:col-span-2 lg:text-[1.5rem]">
        UniverQuest
      </div>
      {/* Centered logo */}
      <div className="flex items-center justify-around sm:col-span-8">
        {/* Adjusted navigation layout */}
        <nav className="col-span-10 flex h-full flex-1 items-center justify-around p-0">
          {/* Distribute main items */}
          <NavMenu items={navigationItems} image={false} />
        </nav>
      </div>
      <div className="z-30 col-span-1 flex items-center justify-center bg-white sm:col-span-2">
        <button className="rounded-md bg-yellow-500 px-[1em] py-[0.5em] text-[0.75rem] text-white transition-colors hover:bg-yellow-600 lg:text-[1rem]">
          JOIN US
        </button>
        {/* Styled button */}
      </div>
    </div>
  );
}

export default Nav;
