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
import { useNavigate } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage } from '../components/ui/avatar'
import greenUserImage from "../assets/userGreen.png"
import {
  User,
  History,
  Settings,
  LogOut,
  ChevronDown,
  UserCircle2,
} from "lucide-react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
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
        className={`
          fixed top-0 left-0 w-full z-40
          px-6 py-5
          border-b
          ${ theme=="light" ? "bg-white/20 border-white/20": "border-primary/20" }
          backdrop-blur-2xl
          backdrop-saturate-150 flex sm:gap-4 lg:gap-8 md:px-10`}>
        
        <div className='flex justify-between items-center w-full'>

          <div className="flex justify-center items-center gap-1">
            <img className='sm:icon-sm md:size-6 lg:size-7' src={leafIcon} alt="icon"/>
            <NavLink to="/" className="sm:heading-md md:heading-lg  text-primary font-semibold">AgriSense</NavLink>
          </div>

          <div className='justify-center items-center gap-3 sm:hidden  lg:flex'>

            <NavLink className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          } 
          to="/detection">Detection</NavLink>

            <NavLink className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          } 
          to="/about-us">About Us</NavLink>

            <NavLink className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          } 
          to="/contact-us">Contact Us</NavLink>
          
          </div>
        </div>

        <div className='shrink-0 md:flex md:gap-2 sm:flex items-center justify-center'>
          {/* <button className='h-fit w-fit shrink-0 btn-2 hover:text-background-body-2 sm:px-4 sm:py-2 sm:text-[12px] sm:font-bold md:font-semibold md:heading-sm' onClick={()=>navigate("/login")}>Log In</button> */}

          <button className='h-fit w-fit shrink-0 btn-1 shadow-muted shadow-[0_10px_24px_-10px_rgba(201,138,43,0.45)] hover:-translate-y-1 ease-in-out duration-300 hover:text-white  sm:px-4 sm:py-2.5 sm:text-[12px] sm:font-bold md:font-semibold md:heading-sm sm:hidden md:flex' onClick={()=>navigate("/signup")}>Sign Up</button>
        </div>

        <div className='sm:flex gap-3 sm:justify-center sm:items-center'>

          <button className={`group size-8 md:size-10 rounded-full hover:cursor-pointer outline-1  flex items-center justify-center hover:outline-0 ${theme == "light" ? "outline-primary bg-background-body hover:bg-primary hover:outline-primary" : "outline-primary bg-background-body hover:bg-primary"}`}
          onClick={()=>{
            (theme=="light") ? setTheme("dark") : setTheme("light");
          }}>
            { 
            theme == "light" ? <LuMoon className='text-primary sm:icon-sm group-hover:text-white'/> : <LuSun className='sm:icon-sm md:icon-md text-primary group-hover:text-background-body'/>
            }
          </button>

          <div className=''>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <button className="flex items-center gap-2 cursor-pointer py-1">
                  <Avatar className="sm:size-8 md:size-10">
                    <AvatarImage src={greenUserImage} />
                  </Avatar>

                  <ChevronDown className="size-4 text-primary" />
                </button>
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-45 bg-background-body-2/60   backdrop-blur-xl shadow-2xl">
                <DropdownMenuGroup>
                  <DropdownMenuLabel className="flex items-center gap-2">
                    <UserCircle2 className="size-4" />
                    My Account
                  </DropdownMenuLabel>

                  <DropdownMenuItem onClick={()=>navigate("/profile")}>
                    <User className="mr-2 size-4" />
                    Profile
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={()=>navigate("/prediction-history")}>
                    <History className="mr-2 size-4" />
                    Prediction History
                  </DropdownMenuItem>

                  <DropdownMenuItem onClick={()=>navigate("/settings")}>
                    <Settings className="mr-2 size-4" />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem onClick={()=>navigate("/signout")} className="hover:bg-red-600/20">
                  <LogOut className="mr-2 size-4" />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <LuMenu className="sm:size-8 md:size-10 lg:hidden hover:cursor-pointer text-primary" onClick={toggleMenu}/>

        </div>

      </nav>

      <div
        ref={navRef}
        className={`
          border
          fixed right-0 top-0
          h-full w-1/2
          border-b 
          backdrop-blur-2xl
          backdrop-saturate-150
          z-50
          transition-transform duration-300 ease-in-out
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
          ${theme == "light" ? "border-white/20 bg-white/20" : "border-primary/20"}
        `}
      >
        <div>
          <div className="flex justify-between items-center  px-2 py-2">
            <div className='flex justify-center items-center gap-1'>
              <img className='sm:icon-sm md:size-6 lg:size-7' src={leafIcon} alt="icon"/>
              <NavLink to="/" className="sm:heading-md  text-primary">AgriSense</NavLink>
            </div>

            <LuX className='sm:size-8 md:size-10 hover:cursor-pointer text-primary' onClick={toggleMenu}/>
          </div>
        </div>    

        <hr className='text-white/20'/>

        <div className='flex flex-col sm:text-md gap-2 py-4 px-2'>

          <NavLink onClick={toggleMenu} to='/' 
          className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          }>
            <LuHouse className='sm:icon-sm'/>
            Home
          </NavLink>

          <NavLink onClick={toggleMenu} to='/detection' className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          }>
            <LuScanSearch className='sm:icon-sm'/>
            Detection
          </NavLink>

          <NavLink onClick={toggleMenu} to='/about-us' className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          }>
            <LuUsers className='sm:icon-sm'/>
            About Us
          </NavLink>

          <NavLink onClick={toggleMenu} to='/contact-us' className={({ isActive }) =>
            `flex gap-2 items-center rounded-full px-3 py-2 hover:cursor-pointer hover:bg-secondary/10 text-primary ${
              isActive ? "bg-[#6FCF97]/20" : ""
            }`
          }>
            <LuPhone className='sm:icon-sm'/>
            Contact Us
          </NavLink>

        </div> 
      </div>
    </>
  )
}
