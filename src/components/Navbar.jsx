import React from "react";
import { appleImg, bagImg, searchImg } from "../utils";
import { navLists } from "../constants";

const Navbar = () => {
  return (
    <header className="w-full py-5 sm:px-10 px-5">
      {/* container with max width */}
      <nav className="flex items-center justify-between max-w-[1120px] mx-auto">
        {/* logo */}
        <img src={appleImg} alt="apple" width={20} height={20} />

        {/* nav links (hidden on small screens) */}
        <div className="flex flex-1 justify-center gap-8 max-sm:hidden">
          {navLists.map((nav) => (
            <div
              key={nav}
              className="text-sm cursor-pointer text-gray-400 hover:text-white transition-colors duration-300"
            >
              {nav}
            </div>
          ))}
        </div>

        {/* icons */}
        <div className="flex items-center gap-6 max-sm:justify-end max-sm:flex-1">
          <img
            src={searchImg}
            alt="search"
            width={18}
            height={18}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          />
          <img
            src={bagImg}
            alt="bag"
            width={18}
            height={18}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
