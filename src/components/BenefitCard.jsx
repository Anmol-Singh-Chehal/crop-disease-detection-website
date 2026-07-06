import React from 'react'

export default function BenefitCard({ icon, title, desc, bg="bg-background-body" }) {
  return (
    <div className={`${bg} rounded-xl flex flex-row gap-3`}>

      <div className='rounded-xl bg-[#c5e4bf] flex w-12 h-12 justify-center items-center shrink-0'>
        <i className={`
          fa-solid ${icon} text-[#3F6A4E] text-xl`}></i>
      </div>

      <div className='flex flex-col'>
        <h2 className='text-primary font-semibold sm:heading-md'>{title}</h2>
        <p className='text-secondary font-secondary sm:text-md'>{desc}</p>
      </div>

    </div>
  )
}
