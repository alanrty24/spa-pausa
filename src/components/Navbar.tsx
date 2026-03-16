import { useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";
import { tabs } from "../lib/data";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      {/* Navbar Mobile */}
      <div
        className={`fixed inset-0 bg-(--color-offwhite) transition-all duration-500 ${isOpen ? "opacity-100 translate-x-0 z-20" : "opacity-0 z-0 pointer-events-none -translate-x-full"} lg:hidden`}
      >
        <div
          className={`fixed inset-0 bg-(--color-offwhite)`}
          onClick={() => {
            setIsOpen(false);
          }}
        />
        <div className="fixed inset-y-0 w-64 bg-(--color-earth) text-white p-4 lg:hidden">
          <div className="flex items-center py-4 justify-between gap-4">
            <a href="/" className="px-4 flex items-center justify-center gap-2">
              PAUSA
            </a>
            <button
              className="flex items-center justify-center w-5 h-5 bg-amber-50 rounded-sm"
              onClick={() => {
                setIsOpen(false);
              }}
            >
              <FaArrowLeft className="text-black p-0.5" />
            </button>
          </div>
          <nav className="mt-4 py-4">
            <ul className="flex justify-center gap-4 flex-col">
              {tabs.map((item) => {
                return (
                  <li
                    key={item.id}
                    className="group relative px-4 py-2 text-lg text-(--color-sead) hover:cursor-pointer"
                  >
                    <a
                      href={item.path}
                      className="relative flex items-center gap-2"
                      onClick={() => {setIsOpen(false)}}
                    >
                      <span>{item.name}</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-(--color-offwhite) transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Desktop Navbar */}
      <div className="hidden lg:fixed lg:inset-x-0 lg:h-32 lg:bg-(--color-sand) lg:block lg:z-20">
        <div className="max-w-4xl xl:max-w-7xl h-full mx-auto flex items-center justify-between">
          <a href="/" className="flex items-center">
            <img
              src="/images/logo/logo-pausa.png"
              alt="Pausa Spa"
              className="h-50 w-auto object-contain lg:h-30"
            />
          </a>
          <nav>
            <ul className="flex justify-center gap-4">
              {tabs.map((item) => {
                return (
                  <li
                    key={item.id}
                    className="group relative px-4 py-2 text-lg text-(--color-earth) hover:cursor-pointer"
                  >
                    <a
                      href={item.path}
                      className="relative flex items-center gap-2"
                    >
                      <span>{item.name}</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 -bottom-1 h-0.5 origin-left scale-x-0 bg-(--color-offwhite) transition-transform duration-300 ease-out group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Main Mobile */}
      <div
        className={`${isOpen ? "hidden" : "flex z-20"} items-center w-full px-8 py-4 justify-between fixed inset-x-0 h-24 bg-(--color-sand) text-2xl lg:hidden`}
      >
        <a href="/" className="flex items-center">
          <img
            src="/images/logo/logo-pausa.png"
            alt="Pausa Spa"
            className="h-20 w-auto object-contain"
          />
        </a>
        <button
          onClick={() => {
            setIsOpen(true);
          }}
        >
          <IoMenu />
        </button>
      </div>
    </div>
  );
};

export default Navbar;
