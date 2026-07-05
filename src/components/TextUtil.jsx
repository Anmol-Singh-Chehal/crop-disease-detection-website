import React from 'react'

export default function TextUtil({ wantBeforeContent=false, text }) {
  return (
    <span className={`flex items-center gap-2 text-sm   uppercase font-muted text-muted sm:text-[12px]  before:bg-muted ${wantBeforeContent ? "before:content-[''] before:w-4 before:h-[0.1px]" : ""}`}>
      {text}
    </span>
  )
}
