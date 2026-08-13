import React from 'react'
import { LuArrowUp, LuUpload } from 'react-icons/lu'
import Properties from '../components/Properties'
import maizeCropCover from "../assets/maizeCrop.avif"
import Divider from '../components/Divider'
import TextUtil from '../components/TextUtil'
import PropertiesCard from '../components/PropertiesCard'
import StepCard from '../components/StepCard'
import BenefitCard from '../components/BenefitCard'
import cropCover from "../assets/cropCover.avif"
import FAQList from '@/components/FAQList'
import { useTheme } from 'next-themes'

export default function Home() {
  const { theme, setTheme } = useTheme();

  return (
    <main className='pt-18'>

      <section className='flex items-center sm:flex-col md:flex-col lg:flex-row gap-10 bg-background-body sm:px-4 lg:px-10 pt-14'>

        <div className='flex flex-col gap-4 py-10 lg:w-1/2'>
          
          <TextUtil wantBeforeContent={true} text={"AI-Powered · Crop Disease Detection"}/>
          <h1 className='sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-semibold'>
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

            <button className={`btn-2 ${theme=="light" ? "": "hover:bg-primary hover:text-background-body"}`}>Learn More</button>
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

      <section className='flex justify-center flex-col items-center gap-4 bg-background-body sm:px-4 lg:px-10 sm:pb-10'>

        <TextUtil wantBeforeContent={true} text={"why agrinsense"}/>
        <p className='text-center text-primary sm:text-2xl md:heading-xl font-semibold'>Everything a scouting notebook should be &mdash; digitized</p>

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

      <section className='flex justify-center flex-col items-center gap-4 sm:px-4 lg:px-10 py-10 bg-background-body-2'>

        <TextUtil wantBeforeContent={true} text={"how it works ?"}/>
        <p className='text-center text-primary sm:text-2xl font-semibold md:heading-xl'>Three steps, one field report.</p>

        <div className="grid sm:grid-cols-1  lg:grid-cols-3 gap-4">
          <StepCard stepText={"01 / upload"} title={"Snap or upload a leaf photo"} desc={"Drag a photo in, or use your phone camera directly on the Detection page. JPG, PNG, or WEBP."}/>

          <StepCard stepText={"02 / ANALYZE"} title={"The model scans for symptoms"} desc={"Leaf pattern, discoloration, and lesion shape are compared against our trained disease library."}/>

          <StepCard stepText={"03 / RESULTS"} title={"Get a full field report"} desc={"Disease name, confidence, symptoms, prevention, treatment, and recovery time — all in one card."}/>
        </div>
      </section>

      <section className='bg-background-body sm:px-4 lg:px-10 flex lg:flex-row sm:flex-col gap-4 items-center pb-10'>

        <div className='flex flex-col gap-4 py-10 lg:w-1/2'>
          <TextUtil wantBeforeContent={true} text={"benefits"}/>
          <p className='text-left text-primary sm:text-2xl font-semibold md:heading-xl'>Built for the person walking the rows, not just the lab.</p>

          <div className="flex flex-col gap-4">
            <BenefitCard icon={"fa-clock"} title={"Catch it early"} desc={"Spot disease while it's still one leaf, not one hectare."}/>

            <BenefitCard icon={"fa-leaf"} title={"Organic-first advice"} desc={"Every report includes an organic solution alongside chemical options."}/>

            <BenefitCard icon={"fa-wifi"} title={"Works offline-first"} desc={"Queue scans in low signal and sync your history once you're back online."}/>
          </div>
        </div>

        <div className='rounded-2xl overflow-clip lg:w-1/2'>
          <img src={cropCover} alt="crop-image" />
        </div>
      </section>

      <section className='flex flex-col justify-center gap-4 items-center py-10 bg-background-body-2'>
        <TextUtil wantBeforeContent={true} text={"quick answers"}/>
        <p className='text-left text-primary sm:text-2xl font-semibold md:heading-xl'>Frequently asked questions.</p>

        <FAQList 
        ques={[
          "Is AgriSense free to use?",
          "Which crops are supported?",
          "Does it work without internet?"
        ]} 
        ans={[
          "The core detection tool is free for individual farmers. Cooperatives and agri-businesses can unlock bulk scanning on a paid plan.",
          "118 crops as of this season, spanning cereals, pulses, vegetables, fruit, and cash crops. See the full list on the Crop Information page.",
          "You can queue photos offline; they'll analyze automatically once your connection returns."
        ]}/>

        <button className={`btn-2 gap-2 outline-0 bg-background-body-2 ${theme == "light" ? "hover:bg-primary" : "hover:bg-background-body"}`}>
          View all FAQs
          <LuArrowUp className='sm:icon-sm rotate-90'/>
        </button>
        
      </section>
    </main>
  )
}
