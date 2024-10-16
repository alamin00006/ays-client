"use client";
import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-[#202f5e] text-white sticky top-0 z-50 border-b border-white">
      <div className="custom-container flex justify-between items-center md:p-4 sm:p-5">
        <div className=" w-[100px] md:h-[50px] sm:h-[30px] md:mt-[-40px] sm:mt-[-50px] p-6 ms-[-40px] ">
          <Image
            width={200}
            height={70}
            className=" w-full object-contain"
            src={"/images/logo.png"}
            alt="Header Logo"
          />
        </div>

        {/* Hamburger Button */}
        <button
          className="text-white md:hidden block"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            ></path>
          </svg>
        </button>

        {/* Navigation Menu */}
        <ul
          className={`${
            isOpen ? "block" : "hidden"
          } md:flex md:flex-row md:items-center md:space-x-6 w-full md:w-auto md:border-0 sm:border-t md:mt-0 md:relative md:top-auto absolute left-0 top-full bg-gray-800 md:bg-transparent flex-col`}
        >
          <li>
            <a
              href="#about"
              className="block py-2 px-2 hover:bg-gray-700 rounded"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="block py-2 px-2  hover:bg-gray-700 rounded"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#mission"
              className="block py-2 px-2 hover:bg-gray-700 rounded"
            >
              Mission
            </a>
          </li>
          <li>
            <a
              href="#vision"
              className="block py-2 px-2 hover:bg-gray-700 rounded"
            >
              Vision
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="block py-2 px-2 hover:bg-gray-700 rounded"
            >
              Services
            </a>
          </li>
          <li>
            <a
              href="#contact-us"
              className="block py-2 px-2 hover:bg-gray-700 rounded"
            >
              Contact Us
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
