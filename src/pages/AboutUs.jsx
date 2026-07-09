import React from 'react'
import aboutImage from "../assets/aboutImage.avif"
import TextUtil from '../components/TextUtil'
import PropertiesCard from '../components/PropertiesCard'
import { Avatar, AvatarImage } from '../components/ui/avatar'
import personImage from "../assets/person.avif"

export default function AboutUs() {

  return (
    <main className='md:pt-20 sm:pt-18'>

      <section className='flex items-center sm:flex-col md:flex-col lg:flex-row gap-10 bg-background-body sm:px-4 lg:px-10 sm:py-10'>

        <div className='flex flex-col sm:gap-4 lg:w-1/2'>
          
          <TextUtil wantBeforeContent={true} text={"our story"}/>
          <h1 className='sm:text-3xl md:text-3xl lg:text-4xl text-primary leading-tight font-semibold'>
            Started in a greenhouse, <br/> not a boardroom.
          </h1>

          <p className='sm:text-lg text-secondary font-secondary'>
          AgriSense began as a final-year project between three agronomy students who kept losing crops to diseases nobody caught in time. We built the tool we wished we'd had. 
          </p>
        </div>

        <div className='rounded-2xl overflow-clip lg:w-1/2'>
          <img src={aboutImage} alt="crop-image" />
        </div>

      </section>

      <section className='flex justify-center  items-center sm:px-4 lg:px-10 py-10'>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <PropertiesCard
            icon="fa-bullseye"
            title="Our mission"
            desc="Put a second pair of expert eyes in every farmer's pocket, regardless of how remote the field."/>

          <PropertiesCard
            icon="fa-binoculars"
            title="Our vision"
            desc="A world where crop loss from preventable disease is caught in days, not seasons."/>

          <PropertiesCard
            icon="fa-hand-holding-heart"
            title="Our values"
            desc="Field-tested over lab-perfect. We'd rather ship something useful than something impressive."/>
        </div>
      </section>

      <section className='flex flex-col justify-center gap-4 items-center bg-background-body py-10 sm:px-4'>
        <TextUtil wantBeforeContent={true} text={"the team"}/>
        <p className='text-center text-primary sm:text-2xl font-semibold md:heading-xl'>Built by people who've walked the rows.</p>

        <div className='grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-10  md:gap-x-40 lg:gap-x-10 py-10'>
            <div className='flex flex-col justify-center items-center gap-2'>
                <Avatar className={"size-30"}>
                    <AvatarImage src={personImage} alt="Devendra Rao"/>
                </Avatar>
                
                <div className='flex flex-col justify-center items-center'>
                    <h3 className='font-semibold sm:text-sm text-center'>Devendra Rao</h3>
                    <h4 className='text-secondary font-secondary  sm:text-sm font-medium text-center'>Co-founder, ML Research</h4>
                </div>
            </div>

            <div className='flex flex-col justify-center items-center gap-2'>
                <Avatar className={"size-30"}>
                    <AvatarImage src={personImage} alt="Devendra Rao"/>
                </Avatar>
                
                <div className='flex flex-col justify-center items-center'>
                    <h3 className='font-semibold sm:text-sm text-center'>Devendra Rao</h3>
                    <h4 className='text-secondary font-secondary  sm:text-sm font-medium text-center'>Co-founder, ML Research</h4>
                </div>
            </div>

            <div className='flex flex-col justify-center items-center gap-2'>
                <Avatar className={"size-30"}>
                    <AvatarImage src={personImage} alt="Devendra Rao"/>
                </Avatar>
                
                <div className='flex flex-col justify-center items-center'>
                    <h3 className='font-semibold sm:text-sm text-center'>Devendra Rao</h3>
                    <h4 className='text-secondary font-secondary  sm:text-sm font-medium text-center'>Co-founder, ML Research</h4>
                </div>
            </div>

            <div className='flex flex-col justify-center items-center gap-2'>
                <Avatar className={"size-30"}>
                    <AvatarImage src={personImage} alt="Devendra Rao"/>
                </Avatar>
                
                <div className='flex flex-col justify-center items-center'>
                    <h3 className='font-semibold sm:text-sm text-center'>Devendra Rao</h3>
                    <h4 className='text-secondary font-secondary  sm:text-sm font-medium text-center'>Co-founder, ML Research</h4>
                </div>
            </div>
        </div>
      </section>
    </main>
  )
}
