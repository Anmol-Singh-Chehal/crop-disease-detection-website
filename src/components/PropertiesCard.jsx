import React from 'react'

export default function PropertiesCard({ icon, title,  desc }) {
  return (
    <div className='bg-white border border-gray-300 rounded-xl py-6 px-6 flex flex-col gap-3 hover:border-gray-400'>

      <div className='rounded-xl bg-[#EFEBDB] flex w-12 h-12 justify-center items-center'>
        <i className={`
          fa-solid ${icon} text-[#3F6A4E] text-xl`}></i>
      </div>

      <div className='flex flex-col gap-3'>
        <h2 className='text-primary font-semibold sm:heading-lg'>{title}</h2>
        <p className='text-secondary font-secondary sm:text-md'>{desc}</p>
      </div>

    </div>
  )
}
