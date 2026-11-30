import React from "react";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

import {
  Mail,
  User,
  Palette,
  ScanSearch,
  Pencil,
  Lock,
} from "lucide-react";

import greenUserImage from "../assets/userGreen.png";
import cover from "../assets/cover.avif";

import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/components/LanguageContext";
import content from "../../content";


export default function Profile() {

  const navigate = useNavigate();

  // ==========================================
  // CURRENT LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  // Get content for selected language
  const profile = content[language].profile;

  // ==========================================
  // USER DATA
  // ==========================================

  const user = profile.user;


  return (
    <main
      className="
        min-h-screen
        mt-21
        md:mt-23
        bg-background-body
        px-4
        py-10
        lg:px-20
      "
    >

      <section
        className="
          mx-auto
          max-w-4xl
          rounded-2xl
          border
          border-primary/10
          bg-background
          shadow-xl
          overflow-hidden
        "
      >

        {/* ===================================== */}
        {/* COVER */}
        {/* ===================================== */}

        <section
          className="
            relative
            sm:h-40
            md:h-60
            overflow-hidden
          "
        >

          <img
            src={cover}
            alt={profile.images.coverAlt}
            className="
              absolute
              inset-0
              w-full
              h-full
              object-cover
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-linear-to-b
              from-background-body/40
              via-background-body/70
              to-background-body
            "
          />

        </section>


        <div className="px-8 pb-8">

          {/* ===================================== */}
          {/* PROFILE HEADER */}
          {/* ===================================== */}

          <div
            className="
              -mt-16
              flex
              flex-col
              items-center
              lg:flex-row
              lg:items-end
              lg:justify-between
              gap-6
            "
          >

            <div
              className="
                flex
                flex-col
                lg:flex-row
                items-center
                gap-6
              "
            >

              <Avatar
                className="
                  size-32
                  border-4
                  border-primary
                  shadow-xl
                "
              >

                <AvatarImage
                  src={greenUserImage}
                  alt={profile.images.profileAlt}
                />

              </Avatar>


              <div
                className="
                  text-center
                  lg:text-left
                  z-10
                "
              >

                <h1
                  className="
                    text-3xl
                    font-bold
                    text-primary
                  "
                >
                  {user.firstName} {user.lastName}
                </h1>


                <p
                  className="
                    text-secondary
                    font-secondary
                  "
                >
                  {profile.role}
                </p>

              </div>

            </div>


            {/* ===================================== */}
            {/* ACTION BUTTONS */}
            {/* ===================================== */}

            <div
              className="
                flex
                sm:flex-col
                md:flex-row
                items-center
                justify-center
                gap-4
              "
            >

              <button
                className="
                  h-fit
                  w-fit
                  shrink-0
                  btn-2
                  hover:text-background-body-2
                  sm:px-4
                  sm:py-2
                  sm:text-[12px]
                  sm:font-bold
                  md:font-semibold
                  md:heading-sm
                  justify-center
                  items-center
                  gap-2
                "
                onClick={() =>
                  navigate("/forgot-password")
                }
              >

                <Lock size={18} />

                {profile.buttons.resetPassword}

              </button>


              <button
                className="
                  h-fit
                  w-fit
                  shrink-0
                  btn-1
                  shadow-muted
                  shadow-[0_10px_24px_-10px_rgba(201,138,43,0.45)]
                  hover:-translate-y-1
                  ease-in-out
                  duration-300
                  hover:text-white
                  sm:px-4
                  sm:py-2.5
                  sm:text-[12px]
                  sm:font-bold
                  md:font-semibold
                  md:heading-sm
                  md:flex
                  justify-center
                  items-center
                  gap-2
                "
                onClick={() =>
                  navigate("/edit-profile")
                }
              >

                <Pencil size={18} />

                {profile.buttons.editProfile}

              </button>

            </div>

          </div>


          {/* ===================================== */}
          {/* DETAILS */}
          {/* ===================================== */}

          <div
            className="
              mt-10
              grid
              gap-6
              md:grid-cols-2
            "
          >

            {/* First Name */}

            <div
              className="
                rounded-xl
                border
                border-primary/10
                bg-background-body-2
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-primary
                  mb-2
                "
              >

                <User size={20} />

                <span className="font-semibold">
                  {profile.details.firstName}
                </span>

              </div>


              <p
                className="
                  text-secondary
                  font-secondary
                "
              >
                {user.firstName}
              </p>

            </div>


            {/* Last Name */}

            <div
              className="
                rounded-xl
                border
                border-primary/10
                bg-background-body-2
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-primary
                  mb-2
                "
              >

                <User size={20} />

                <span className="font-semibold">
                  {profile.details.lastName}
                </span>

              </div>


              <p
                className="
                  text-secondary
                  font-secondary
                "
              >
                {user.lastName}
              </p>

            </div>


            {/* Email */}

            <div
              className="
                rounded-xl
                border
                border-primary/10
                bg-background-body-2
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-primary
                  mb-2
                "
              >

                <Mail size={20} />

                <span className="font-semibold">
                  {profile.details.email}
                </span>

              </div>


              <p
                className="
                  text-secondary
                  break-all
                  font-secondary
                "
              >
                {user.email}
              </p>

            </div>


            {/* Theme */}

            <div
              className="
                rounded-xl
                border
                border-primary/10
                bg-background-body-2
                p-5
              "
            >

              <div
                className="
                  flex
                  items-center
                  gap-3
                  text-primary
                  mb-2
                "
              >

                <Palette size={20} />

                <span className="font-semibold">
                  {profile.details.selectedTheme}
                </span>

              </div>


              <p
                className="
                  text-secondary
                  font-secondary
                "
              >
                {user.theme}
              </p>

            </div>

          </div>


          {/* ===================================== */}
          {/* STATS */}
          {/* ===================================== */}

          <div
            className="
              mt-8
              rounded-xl
              border
              border-primary/10
              bg-primary/10
              p-6
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
                text-primary
              "
            >

              <ScanSearch size={24} />

              <div>

                <h3 className="font-semibold">
                  {profile.stats.totalScans}
                </h3>

                <p
                  className="
                    text-4xl
                    font-bold
                    mt-2
                    font-secondary
                  "
                >
                  {user.totalScans}
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}