import React from 'react'
import { LuLeaf } from 'react-icons/lu'

export default function Divider() {
  return (
    <div className='flex justify-center items-center gap-4 opacity-60 py-10'>
      <div className='line'></div>
      <LuLeaf className='sm:icon-sm text-primary'/>
      <div className='line'></div>
    </div>
  )
}
