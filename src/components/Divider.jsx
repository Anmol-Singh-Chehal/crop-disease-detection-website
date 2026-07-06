import React from 'react'
import { LuLeaf } from 'react-icons/lu'

export default function Divider({ bg="bg-background-body", padding="py-10" }) {
  return (
    <div className={`flex justify-center items-center gap-4 ${bg} ${padding}`}>
      <div className='line opacity-60'></div>
      <LuLeaf className='sm:icon-sm text-primary opacity-60'/>
      <div className='line opacity-60'></div>
    </div>
  )
}
