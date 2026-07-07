import React from 'react'
import TextUtil from '@/components/TextUtil'
import ImageUploader from '../components/ImageUploader'

export default function Detection() {
  return (
    <main className='pt-18'>

      <section className='flex flex-col gap-3 py-10 sm:px-4 lg:px-10 bg-background-body'>
        <TextUtil wantBeforeContent={true} text={"scan a leaf"}/>
        <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Upload a photo, get a field report.</h2>
        <p className='text-left text-secondary font-secondary sm:text-md'>This demo uses static sample data — no image is actually analyzed.</p>
      </section>

      
      <ImageUploader/>

      

    </main>
  )
}
