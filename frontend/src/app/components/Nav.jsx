import { navigationItems } from "../data/navigation";
import NavMenu from "./NavMenu";

function Nav() {
  return (
    <div className="grid grid-cols-12 h-[4.25em] bg-white shadow-md z-100 max-w-[1800px] mx-auto ">
      {/* Added background and shadow */}
      <div className="col-span-1 sm:col-span-2 flex items-center justify-center text-[1rem]  lg:text-[1.5rem] font-semibold ">
        UniverQuest
      </div>
      {/* Centered logo */}
      <div className=" sm:col-span-8 flex items-center justify-around">
        {/* Adjusted navigation layout */}
        <nav className="col-span-10 flex-1 flex p-0 justify-around h-full items-center ">
          {/* Distribute main items */}
          <NavMenu items={navigationItems} image={false} />
        </nav>
      </div>
      <div className="col-span-1 sm:col-span-2 flex items-center justify-center">
        <button className="text-[0.75rem] lg:text-[1rem] bg-yellow-500 text-white px-[1em] py-[0.5em] rounded-md hover:bg-yellow-600 transition-colors">
          JOIN US
        </button>
        {/* Styled button */}
      </div>
    </div>
  );
}

export default Nav;
