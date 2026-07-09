import React from 'react'
import { useTheme } from 'next-themes'

export default function PropertiesCard({ icon, title,  desc }) {
  const { theme, setTheme } = useTheme();

  return (
    <div className='bg-background-body-2 border border-gray-300 rounded-xl py-6 px-6 flex flex-col gap-3 hover:border-gray-400 dark:hover:border-primary'>

      <div className={`rounded-xl flex w-12 h-12 justify-center items-center bg-background-body`}>
        <i className={`
          fa-solid ${icon} ${theme == "light" ? "text-[#3F6A4E]" : "text-[#629172]"} text-xl`}></i>
      </div>

      <div className='flex flex-col gap-3'>
        <h2 className='text-primary font-semibold sm:heading-lg'>{title}</h2>
        <p className='text-secondary font-secondary sm:text-md'>{desc}</p>
      </div>

    </div>
  )
}
