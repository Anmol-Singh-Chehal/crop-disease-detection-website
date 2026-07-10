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
import cover from "../assets/cover.avif"
import yellowUserImage from "../assets/userYellow.png"
import greenUserImage from "../assets/userGreen.png"
import blackUserImage from "../assets/userBlack.png"

export default function EditProfile() {
  const {theme, setTheme} = useTheme();
  const [ showPassword, setShowPassword ] = useState(false);
  const [avatar, setAvatar] = useState(null);

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatar(URL.createObjectURL(file));
    }
  };

  return (
    <main className="pt-18 md:pt-20 min-h-screen flex flex-col lg:flex-row"> 
      
      <section className="relative h-20 lg:h-auto lg:flex-1 lg:w-1/2 overflow-hidden">
        <img
            src={cover}
            alt="login-cover-image"
            className="absolute inset-0 w-full h-full object-cover"
        />

        <div className={`absolute inset-0 bg-linear-to-b ${theme == "light" ? "from-primary/40 via-primary/70 to-primary" : "from-background-body/40 via-background-body/70 to-background-body"}`} />
      </section>

      <section className='flex flex-col gap-6 py-10 sm:px-4 lg:px-10 bg-background-body lg:w-1/2 justify-center items-center'>

        <div className='flex flex-col gap-2 w-full'>
          <TextUtil wantBeforeContent={true} text={"Edit carefully"}/>
            <h2 className='text-left text-primary sm:text-2xl md:text-3xl lg:text-4xl font-semibold md:heading-xl'>Edit your profile</h2>
            <div className='flex gap-2'>
              <p className='text-left text-secondary font-secondary sm:text-md'>Don't want to edit?</p>
              <NavLink to={"/profile"} className={"text-muted font-semibold font-secondary hover:underline"}>Go to profile</NavLink>
            </div>
        </div>

        <form action="" className='bg-background-body flex flex-col gap-10 w-full'>
          <FieldGroup className='flex flex-col gap-4'>

            <div className='sm:flex sm:gap-6 md:gap-10 lg:flex lg:gap-10'>

              <Field className={"w-fit shrink-0 flex flex-col  justify-center items-center"}>
                <h4 className={"w-full text-center font-secondary font-semibold sm:text-sm text-primary"}>Profile Photo</h4>

                <div className="flex justify-center">
                  <label
                    htmlFor="avatar-upload"
                    className="relative group cursor-pointer"
                  >
                    {theme == "light" ?
                    <img
                      src={
                        avatar ??
                        blackUserImage
                      }
                      alt="Profile Avatar"
                      className="w-28 h-28 rounded-full object-cover border-4 border-primary transition duration-300 group-hover:brightness-75"
                    /> :
                    <img
                      src={
                        avatar ??
                        greenUserImage
                      }
                      alt="Profile Avatar"
                      className="w-28 h-28 rounded-full object-cover border-4 border-primary transition duration-300 group-hover:brightness-75"
                    />}

                    <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/80 opacity-0 group-hover:opacity-100 transition">
                      <span className="text-primary font-primary text-sm font-medium">
                        Change
                      </span>
                    </div>
                  </label>

                  <input
                    id="avatar-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleAvatarChange}
                  />
                </div>
              </Field>

              <div className='flex sm:flex-col lg:flex-col gap-4 w-full'>
                <Field>
                  <FieldLabel htmlFor="fieldgroup-first-name">First name</FieldLabel>
                  <Input
                    id="fieldgroup-first-name"
                    type="text"
                    />
                </Field>

                <Field>
                  <FieldLabel htmlFor="fieldgroup-last-name">Last name</FieldLabel>
                  <Input
                    id="fieldgroup-last-name"
                    type="text"
                    />
                </Field>
              </div>

            </div>

          </FieldGroup>
          
          <button className='transform hover:-translate-y-1 duration-200 ease-in-out btn-1 gap-2 justify-center items-center sm:text-[16px] w-full'>
            Save Changes
            <LuArrowRight className='icon-sm'/>
          </button>
        </form>

      </section>

    </main>
  )
}
