import React from 'react'
import leafIcon from "../assets/leafIcon.svg"
import { LuMenu } from "react-icons/lu";
import { useTheme } from 'next-themes';
import { 
  LuSun, 
  LuMoon, 
  LuX,
  LuHouse,
  LuWorkflow,
  LuScanSearch,
  LuUsers,
  LuPhone,
} from "react-icons/lu";
import { useState, useRef, useEffect } from 'react';

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  function toggleMenu() {
    setMenuOpen(!menuOpen);
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        menuOpen &&
        navRef.current &&
        !navRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className="
          fixed top-0 left-0 w-full z-40
          flex justify-between items-center
          px-6 py-5
          border-b border-white/20
          bg-white/20
          backdrop-blur-2xl
          backdrop-saturate-150">
        <div className="flex justify-center items-center gap-1">
          <img className='sm:icon-sm md:size-6 lg:size-7' src={leafIcon} alt="icon"/>
          <a href="/" className="sm:heading-lg  text-primary font-semibold">AgriSense</a>
        </div>

        <div className='justify-center items-center gap-3 sm:hidden md:flex lg:flex'>
          <a href="">How It Works?</a>
          <a href="">Detection</a>
          <a href="">About Us</a>
          <a href="">Contact Us</a>
        </div>

        <div className='sm:flex md:hidden lg:hidden gap-3 items-center'>
          <button className='group size-8 rounded-full hover:cursor-pointer outline-1 outline-gray-400 bg-gray-100 flex items-center justify-center hover:outline-0 hover:bg-primary hover:outline-primary'
          onClick={()=>{
            (theme=="light") ? setTheme("dark") : setTheme("light");
          }}>
            { 
            theme == "light" ? <LuMoon className='text-primary sm:icon-sm group-hover:text-white'/> : <LuSun className='sm:icon-sm text-primary group-hover:text-white'/>
            }
          </button>
          <LuMenu className="sm:icon-md hover:cursor-pointer" onClick={toggleMenu}/>
        </div>
      </nav>

      <div
        ref={navRef}
        className={`
          border
          fixed right-0 top-0
          h-full w-1/2
          border-b border-white/20
          bg-white/20
          backdrop-blur-2xl
          backdrop-saturate-150
          z-50
          transition-transform duration-300 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div>
          <div className="flex justify-between items-center  px-2 py-2">
            <div className='flex justify-center items-center gap-1'>
              <img className='sm:icon-sm md:size-6 lg:size-7' src={leafIcon} alt="icon"/>
              <a href="/" className="sm:heading-md  text-primary">AgriSense</a>
            </div>

            <LuX className='sm:icon-sm hover:cursor-pointer' onClick={toggleMenu}/>
          </div>
        </div>    

        <hr className='text-white/20'/>

        <div className='flex flex-col sm:text-md gap-2 py-4 px-2'>
          <a href='' className='flex gap-2 items-center  hover:cursor-pointer'>
            <LuHouse className='sm:icon-sm'/>
            Home
          </a>
          <a href='' className='flex gap-2 items-center  hover:cursor-pointer'>
            <LuWorkflow className='sm:icon-sm'/>
            How It Works ?
          </a>
          <a href='' className='flex gap-2 items-center  hover:cursor-pointer'>
            <LuScanSearch className='sm:icon-sm'/>
            Detection
          </a>
          <a href='' className='flex gap-2 items-center  hover:cursor-pointer'>
            <LuUsers className='sm:icon-sm'/>
            About Us
          </a>
          <a href='' className='flex gap-2 items-center  hover:cursor-pointer'>
            <LuPhone className='sm:icon-sm'/>
            Contact Us
          </a>
        </div> 
      </div>
    </>
  )
}
