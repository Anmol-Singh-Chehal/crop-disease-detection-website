import React from "react";

import { Avatar, AvatarImage } from "../components/ui/avatar";

import aboutImage from "../assets/aboutImage.avif";
import personImage from "../assets/person.avif";

import TextUtil from "../components/TextUtil";
import PropertiesCard from "../components/PropertiesCard";

import { useLanguage } from "@/components/LanguageContext";
import content from "../../content";

export default function AboutUs() {

  // ==========================================
  // LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  const about = content[language].about;

  return (
    <main className="pt-18">

      {/* ========================================== */}
      {/* OUR STORY */}
      {/* ========================================== */}

      <section className="flex items-center sm:flex-col md:flex-col lg:flex-row gap-10 bg-background-body sm:px-4 lg:px-10 pt-14">

        <div className="flex flex-col gap-4 py-10 lg:w-1/2">

          <TextUtil
            wantBeforeContent={true}
            text={about.story.eyebrow}
          />

          <h1 className="sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-semibold">

            {about.story.title.firstLine}

            <br />

            {about.story.title.secondLine}

          </h1>

          <p className="sm:text-lg text-secondary font-secondary">

            {about.story.description}

          </p>

        </div>


        <div className="rounded-2xl overflow-clip lg:w-1/2">

          <img
            src={aboutImage}
            alt={about.story.imageAlt}
          />

        </div>

      </section>


      {/* ========================================== */}
      {/* MISSION / VISION / VALUES */}
      {/* ========================================== */}

      <section className="flex justify-center flex-col items-center gap-4 bg-background-body sm:px-4 lg:px-10 py-10">

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {about.values.map((value, index) => (

            <PropertiesCard
              key={index}
              icon={value.icon}
              title={value.title}
              desc={value.description}
            />

          ))}

        </div>

      </section>


      {/* ========================================== */}
      {/* TEAM */}
      {/* ========================================== */}

      <section className="flex flex-col justify-center gap-4 items-center bg-background-body-2 py-10 sm:px-4">

        <TextUtil
          wantBeforeContent={true}
          text={about.team.eyebrow}
        />

        <p className="text-center text-primary sm:text-2xl font-semibold md:heading-xl">

          {about.team.heading}

        </p>


        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-x-40 lg:gap-x-10 py-10">

          {about.team.members.map((member, index) => (

            <div
              key={index}
              className="flex flex-col justify-center items-center gap-2"
            >

              <Avatar className="size-30">

                <AvatarImage
                  src={personImage}
                  alt={member.imageAlt}
                />

              </Avatar>


              <div className="flex flex-col justify-center items-center">

                <h3 className="font-semibold sm:text-sm text-center">

                  {member.name}

                </h3>

                <h4 className="text-secondary font-secondary sm:text-sm font-medium text-center">

                  {member.role}

                </h4>

              </div>

            </div>

          ))}

        </div>

      </section>

    </main>
  );
}