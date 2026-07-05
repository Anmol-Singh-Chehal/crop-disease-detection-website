import React from 'react'
import { LuLeaf } from 'react-icons/lu'

export default function Divider() {
  return (
    <div className='flex justify-center items-center gap-4 py-10  bg-background-body'>
      <div className='line opacity-60'></div>
      <LuLeaf className='sm:icon-sm text-primary opacity-60'/>
      <div className='line opacity-60'></div>
    </div>
  )
}
