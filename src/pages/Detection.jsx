import React from 'react'
import TextUtil from '@/components/TextUtil'
import ImageUploader from '../components/ImageUploader'

export default function Detection() {
  return (
    <main className='pt-18 bg-background-body pb-10'>

      <section className='flex flex-col gap-2 py-10 sm:px-4 lg:px-10'>
        <TextUtil wantBeforeContent={true} text={"scan a leaf"}/>
        <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Upload a photo, get a field report.</h2>
        <p className='text-left text-secondary font-secondary sm:text-md'>This demo uses static sample data — no image is actually analyzed.</p>
        
      </section>

      <section className='flex flex-col lg:flex-row gap-10 lg:px-10'>
        <ImageUploader/>

        <section class="bg-background-body-2 border border-gray-300 rounded-xl py-6 px-6 flex flex-col gap-3 hover:border-gray-400 transform hover:-translate-y-1 duration-200 ease-in-out cursor-pointer sm:mx-4   md:mt-0 w-fit h-fit lg:w-1/3">
          <h4 className='text-primary font-semibold sm:text-lg flex items-center gap-2'>
            <i className="fa-solid fa-circle-info"></i>
            Tips for a clean scan
          </h4>
          <ul className='text-secondary sm:text-md flex flex-col list-disc px-4'>
            <li className='font-secondary'>Photograph a single leaf against a plain background.</li>
            <li className='font-secondary'>Use natural daylight &mdash; avoid harsh flash.</li>
            <li className='font-secondary'>Fill the frame; get close to the affected area.</li>
            <li className='font-secondary'>Include both healthy and spotted regions if visible.</li>
          </ul>
        </section>
      </section>

    </main>
  )
}
