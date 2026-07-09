import React from 'react'
import TextUtil from '@/components/TextUtil'
import { NavLink } from 'react-router-dom'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from '@/components/ui/input'
import { Eye, EyeClosed } from 'lucide-react'
import { LuArrowRight } from 'react-icons/lu'
import { useTheme } from 'next-themes'
import googleIcon from "../assets/googleIcon.png"
import facebookIcon from "../assets/facebookIcon.png"
import { useState } from 'react'
import loginCover from "../assets/loginCover.avif"

export default function ResetPassword() {
  const {theme, setTheme} = useTheme();
  const [ showNewPassword, setShowNewPassword ] = useState(false);
  const [ showConfirmPassword, setShowConfirmPassword ] = useState(false);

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

      <section className='flex flex-col gap-6 py-10 sm:px-4 lg:px-10 bg-background-body lg:w-1/2 justify-center items-center'>

        <div className='flex flex-col gap-2 w-full'>
          <TextUtil wantBeforeContent={true} text={"almost there"}/>
            <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Set a new password</h2>
            <p className='text-left text-secondary font-secondary sm:text-md'>Choose a strong password you haven't used before on this account.</p>
        </div>

        <form action="" className='bg-background-body flex flex-col gap-10 w-full'>
          <FieldGroup className='flex flex-col gap-4'>

            <Field>
              <FieldLabel htmlFor="fieldgroup-new-password">New password</FieldLabel>

              <div className="relative">
                <Input type={showNewPassword ? "text" : "password"} id="fieldgroup-new-password" />
                {
                  showNewPassword ? <Eye className="absolute top-3 right-3 text-primary cursor-pointer" onClick={() => setShowNewPassword(!showNewPassword)}/> : <EyeClosed className="absolute top-3 right-3 text-primary cursor-pointer" onClick={() => setShowNewPassword(!showNewPassword)}/>
                }
              </div>
            </Field>

            <Field>
              <FieldLabel htmlFor="fieldgroup-confirm-new-password">Confirm new password</FieldLabel>

              <div className="relative">
                <Input type={showConfirmPassword ? "text" : "password"} id="fieldgroup-confirm-new-password" />
                {
                  showConfirmPassword ? <Eye className="absolute top-3 right-3 text-primary cursor-pointer" onClick={() => setShowConfirmPassword(!showConfirmPassword)}/> : <EyeClosed className="absolute top-3 right-3 text-primary cursor-pointer" onClick={() => setShowConfirmPassword(!showConfirmPassword)}/>
                }
              </div>
            </Field>

          </FieldGroup>

          <button className='transform hover:-translate-y-1 duration-200 ease-in-out btn-1 gap-2 justify-center items-center sm:text-[16px] w-full'>
            Reset Password
          </button>
        </form>

      </section>

    </main>
  )
}
