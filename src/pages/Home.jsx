import React from 'react'
import { LuCamera, LuUpload } from 'react-icons/lu'
import Properties from '../components/Properties'
import maizeCropCover from "../assets/maizeCrop.avif"
import Divider from '../components/Divider'
import TextUtil from '../components/TextUtil'
import PropertiesCard from '../components/PropertiesCard'

export default function Home() {

  return (
    <main className=''>

      <section className='flex items-center sm:flex-col md:flex-col lg:flex-row gap-4 bg-background-body sm:px-4'>

        <div className='flex flex-col gap-4 py-10 lg:w-1/2'>
          
          <TextUtil wantBeforeContent={true} text={"AI-Powered · Crop Disease Detection"}/>
          <h1 className='sm:text-3xl text-primary leading-tight font-semibold'>
            Read the crop <br/> before it reads you.
          </h1>

          <p className='sm:text-lg text-secondary font-secondary'>
          Photograph a leaf, get a field report back &mdash; disease name, confidence, and what to do next. Built for scouts, agronomists, and anyone with a phone and a field. 
          </p>

          <div className='flex items-center sm:gap-4'>
            <button className='btn-1 gap-2'>
              <LuUpload className='sm:icon-sm'/>
              Upload Image
            </button>

            <button className='btn-2'>Learn More</button>
          </div>

          <section className='flex flex-wrap gap-8 pt-6'>
            <Properties value={42800} suffix={"+"} text={"leaves scanned"} duration={2}/>
            <Properties value={99.61} decimals={2} suffix={"%"} text={"model confidence avg."} duration={2}/>
            <Properties value={118} text={"diseases catalogued"} duration={2}/>
          </section>
        </div>

        <div className='rounded-2xl overflow-clip lg:w-1/2'>
          <img src={maizeCropCover} alt="crop-image" />
        </div>

      </section>

      <Divider/>

      <section className='flex justify-center flex-col items-center gap-4 bg-background-body sm:px-4'>

        <TextUtil wantBeforeContent={true} text={"why agrinsense"}/>
        <p className='text-center text-primary text-2xl font-semibold'>Everything a scouting notebook should be &mdash; digitized</p>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <PropertiesCard
            icon="fa-bolt"
            title="Instant field reports"
            desc="Drop a photo in and get a structured diagnosis back in seconds — symptoms, spread risk, and treatment in one card."/>

          <PropertiesCard
            icon="fa-seedling"
            title="118 crops & counting"
            desc="From wheat and rice to cotton and chili — browse a growing library of crops and the diseases that trouble them."/>

          <PropertiesCard
            icon="fa-chart-line"
            title="Track every scan"
            desc="Every upload lands in your dashboard, so you can watch patterns across fields and seasons over time."/>
        </div>
      </section>

      
    </main>
  )
}
