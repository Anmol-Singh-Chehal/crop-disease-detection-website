import React from 'react'
import TextUtil from './TextUtil'

export default function StepCard({stepText, title, desc}) {
  return (
    <div className='bg-white py-6 flex flex-col gap-3'>

      <TextUtil wantBeforeContent={false} text={stepText}/>
      <h2 className='text-primary font-semibold sm:heading-lg'>{title}</h2>
      <p className='text-secondary font-secondary sm:text-md'>{desc}</p>

    </div>
  )
}
