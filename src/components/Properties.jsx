import React from 'react'
import CountUpModule from "react-countup";

const CountUp = CountUpModule.default;

export default function Properties({ value, duration, suffix, text, decimals}) {
  return (
    <div className='flex flex-col text-primary gap-2 shrink-0'>
      <CountUp className="sm:text-4xl font-semibold"
        end={value}
        decimals={decimals}
        duration={duration}
        suffix={suffix}
      />
      <div className='sm:text-[12px] uppercase font-muted text-secondary'>{text}</div>
    </div>
  )
}
