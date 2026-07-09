import React from 'react'
import leafIcon from "../assets/leafIcon.svg"
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";
import { LuLeaf } from 'react-icons/lu'
import { useTheme } from 'next-themes';

export default function Footer() {
  const { theme, setTheme } = useTheme();

  return (
    <footer className={` ${theme=="light" ? "bg-primary" : "bg-[#0e1f1b]"}`}>

      <section className='py-15 flex flex-col justify-center items-center gap-2 sm:px-4 lg:px-10'>
        <h1 className='sm:text-2xl md:heading-xl font-semibold  text-white text-center'>Got a leaf that doesn't look right?</h1>
        <p className='sm:text-md font-secondary text-gray-300 text-center'>Run your first scan in under a minute, or reach out to our agronomy team for a second opinion.</p>
        <div className='flex gap-4'>
          <button className='btn-1 shadow-muted shadow-[0_10px_24px_-10px_rgba(201,138,43,0.45)] hover:-translate-y-1 ease-in-out duration-300 hover:text-white hover:bg-[#af741c]'>Start a Scan</button>
          <button className={`btn-2  ${
            theme == "light" ? "outline-white bg-primary text-white hover:bg-[#3F6B4F]" : "hover:text-background-body-2"
          }`}>Contact Us</button>
        </div>
      </section>

      <section className='grid sm:grid-cols-1 md:grid-cols-[2fr_1fr] lg:grid-cols-[2fr_1fr_1fr] gap-10 sm:px-4 lg:px-10'>
        
        <div className='flex flex-col gap-4'>
          <div className="flex items-center gap-1">
            <img className='sm:icon-sm md:size-6 lg:size-7' src={leafIcon} alt="icon"/>
            <a href="/" className="sm:heading-lg text-white font-semibold">AgriSense</a>
          </div>

          <p className='sm:text-md font-secondary text-gray-300 text-left'>A field-report style AI assistant that scouts your crop photos for disease, so you catch trouble before it spreads.</p>

          <div className='flex gap-2'>
            <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
              <FaFacebookF className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
            </a>

            <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
              <FaXTwitter className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
            </a>

            <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
              <FaInstagram className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
            </a>

            <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
              <FaYoutube className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
            </a>
          </div>

        </div>

        <div className='flex flex-col gap-3'>
          <h3 className='sm:text-lg font-semibold text-white'>Explore</h3>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>Disease Detection</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>Disease Library</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>Crop Information</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>Dashboard</a>
        </div>

        <div className='flex flex-col gap-3'>
          <h3 className='sm:text-lg font-semibold text-white '>Company</h3>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>About Us</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>FAQ</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>Contact Us</a>
          <a href="" className='text-gray-300 font-secondary sm:text-sm hover:text-muted w-fit'>How It Works ?</a>
        </div>
      </section>

      <div className={`flex justify-center items-center gap-4 py-5  sm:px-4 lg:px-10 ${theme == "light" ? "bg-primary" : "bg-[#0e1f1b]"}`}>
        <div className="flex-1 h-px bg-[linear-gradient(to_right,#5b6a5f,transparent)]"></div>
        <LuLeaf className="text-secondary opacity-80 sm:icon-sm" />
        <div className="flex-1 h-px bg-[linear-gradient(to_left,#5b6a5f,transparent)]"></div>
      </div>
      
      <section className='sm:text-sm text-secondary flex flex-col gap-4 sm:px-4 lg:px-10 pb-6 md:flex-row justify-center items-center'>
        <span>© 2026 AgriSense Labs. All rights reserved.</span>
        <span>Sample UI — no live predictions are made.</span>
      </section>
    </footer>
  )
}
