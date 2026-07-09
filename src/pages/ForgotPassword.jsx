import React from 'react'
import TextUtil from '@/components/TextUtil'
import { NavLink, useNavigate } from 'react-router-dom'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from '@/components/ui/input'
import { Eye, EyeClosed } from 'lucide-react'
import { LuArrowLeft, LuArrowRight, LuSend } from 'react-icons/lu'
import { useTheme } from 'next-themes'
import googleIcon from "../assets/googleIcon.png"
import facebookIcon from "../assets/facebookIcon.png"
import { useState } from 'react'
import loginCover from "../assets/loginCover.avif"

export default function ForgotPassword() {
  const {theme, setTheme} = useTheme();
  const navigate = useNavigate();
  const [ showPassword, setShowPassword ] = useState(false);

  return (
    <main className="lg:min-h-screen pt-18 md:pt-20 flex flex-col lg:flex-row"> 
      
      <section className="relative h-20 lg:h-auto lg:flex-1 lg:w-1/2 overflow-hidden">
        <img
            src={loginCover}
            alt="login-cover-image"
            className="absolute inset-0 w-full h-full object-cover"
        />

        <div className={`absolute inset-0 bg-linear-to-b ${theme == "light" ? "from-primary/40 via-primary/70 to-primary" : "from-background-body/40 via-background-body/70 to-background-body"}`} />
      </section>

      <section className='flex flex-col gap-6 py-10 sm:px-4 lg:px-10 bg-background-body justify-center items-center lg:w-1/2'>

        <div className='flex flex-col gap-2 w-full'>
          <TextUtil wantBeforeContent={true} text={"account recovery"}/>
          <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Reset your password</h2>
          <p className='text-left text-secondary font-secondary sm:text-md'>Enter the email tied to your account and we'll send a reset link.</p>
        </div>

        <form action="" className='bg-background-body flex flex-col gap-10 w-full'>
          <FieldGroup className='flex flex-col gap-4'>
            <Field>
              <FieldLabel htmlFor="fieldgroup-email">Email</FieldLabel>
              <Input
                id="fieldgroup-email"
                type="email"
                />
            </Field>
          </FieldGroup>

          <button className='transform hover:-translate-y-1 duration-200 ease-in-out btn-1 gap-2 justify-center items-center sm:text-[16px] w-full'>
          Send Reset Link
            <LuSend className='icon-sm'/>
          </button>
        </form>

        <button onClick={()=>navigate("/login")} className={`btn-2 self-center w-fit gap-2 outline-0 ${theme == "light" ? "hover:bg-primary" : "hover:bg-background-body-2"}`}>
          <LuArrowLeft className='sm:icon-sm'/>
          Back to log in
        </button>

      </section>

    </main>
  )
}
