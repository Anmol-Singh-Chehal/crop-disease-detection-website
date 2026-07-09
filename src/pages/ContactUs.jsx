import React from 'react'
import TextUtil from '@/components/TextUtil'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { LuSend } from "react-icons/lu";
import BenefitCard from '@/components/BenefitCard'
import Divider from '@/components/Divider'
import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";

export default function ContactUs() {
  return (
    <main className='flex flex-col justify-center sm:gap-6 items-center bg-background-body pt-28 pb-10 sm:px-4'>
        <TextUtil wantBeforeContent={true} text={"get in touch"}/>
        <p className='text-center text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>We read every message.</p>
        
        <section className='flex sm:flex-col lg:flex-row sm:gap-4 w-full'>
          
          <div className='bg-background-body-2 border border-gray-300 rounded-xl py-6 px-6 flex flex-col gap-3 hover:border-primary  transform hover:-translate-y-1 duration-200 ease-in-out w-full'>
            <h2 className='text-primary font-semibold sm:text-lg'>Send a message</h2>

            <form action="" className='flex flex-col gap-4'>
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="fieldgroup-name" className={"font-secondary font-semibold text-primary"}>Name</FieldLabel>
                  <Input id="fieldgroup-name" className={"focus:ring-primary text-gray-300 font-secondary"}/>
                </Field>

                <Field>
                  <FieldLabel htmlFor="fieldgroup-email" className={"font-secondary font-semibold text-primary"}>Email</FieldLabel>
                  <Input
                    id="fieldgroup-email"
                    type="email"
                    className={"focus:ring-primary text-gray-300 font-secondary"}/>
                  <FieldDescription className={"font-secondary font-semibold text-primary sm:text-[12px]"}>
                    We&apos;ll send updates to this address.
                  </FieldDescription>
                </Field>

                <Field>
                  <FieldLabel htmlFor="fieldgroup-subject" className={"font-secondary font-semibold text-primary"}>Subject</FieldLabel>
                  <Input id="fieldgroup-subject" className={"focus:ring-primary text-gray-300 font-secondary"}/>
                </Field>

                <Field>
                  <FieldLabel htmlFor="fieldgroup-message" className={"font-secondary font-semibold text-primary"}>Message</FieldLabel>
                  <Textarea id="fieldgroup-message" className={"focus:ring-primary text-gray-300 font-secondary"}/>
                </Field>

              </FieldGroup>

              <button className='transform hover:-translate-y-1 duration-200 ease-in-out btn-1 gap-2 justify-center items-center sm:text-[16px]'>
                Send Message
                <LuSend className='sm:icon-sm'/>
              </button>
            </form>
          </div>

          <div className='bg-background-body-2 border border-gray-300 rounded-xl py-6 px-6 flex flex-col gap-3 hover:border-gray-400 w-full transform hover:-translate-y-1 duration-200 ease-in-out h-fit'>
            <div className="flex flex-col gap-6">
              <BenefitCard bg='bg-background-body-2' icon={"fa-location-dot"} title={"Office"} desc={"Plot 12, AgriTech Park, Patiala, Punjab 147001, India"}/>
  
              <BenefitCard bg='bg-background-body-2' icon={"fa-phone"} title={"Phone"} desc={"+91 98765 43210"}/>
  
              <BenefitCard bg='bg-background-body-2' icon={"fa-envelope"} title={"Email"} desc={"hello@agrisense.example"}/>
            </div>

            <Divider bg='bg-background-body-2' padding='py-2'/>

            <div className='flex gap-2'>
              <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
                <FaFacebookF className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
              </a>
  
              <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
                <FaXTwitter className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
              </a>
  
              <a href='' className='outline-1 outline-gray-400 rounded-full sm:icon-lg flex justify-center items-center hover:bg-muted hover:outline-muted group cursor-pointer duration-200 ease-in-out'>
                <FaInstagram className="sm:icon-sm  text-gray-400 group-hover:text-ink"/>
              </a>
            </div>

          </div>
        </section>
    </main>
  )
}
