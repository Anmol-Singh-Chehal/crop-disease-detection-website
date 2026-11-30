import React from "react";

import TextUtil from "@/components/TextUtil";

import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";

import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";

import { LuSend } from "react-icons/lu";

import BenefitCard from "@/components/BenefitCard";
import Divider from "@/components/Divider";

import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
} from "react-icons/fa6";

import { useLanguage } from "@/components/LanguageContext";
import content from "../../content";


export default function ContactUs() {

  // ==========================================
  // LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  const contact = content[language].contact;

  const {
    header,
    form,
    information,
  } = contact;


  return (

    <main
      className="
        flex
        flex-col
        justify-center
        sm:gap-6
        items-center
        bg-background-body
        pt-28
        pb-10
        sm:px-4
        lg:px-10
      "
    >

      {/* ========================================== */}
      {/* HEADER */}
      {/* ========================================== */}

      <TextUtil
        wantBeforeContent={true}
        text={header.eyebrow}
      />


      <p
        className="
          text-center
          text-primary
          sm:text-2xl
          md:text-3xl
          lg:text-4xl
          font-semibold
          md:heading-xl
        "
      >
        {header.heading}
      </p>


      {/* ========================================== */}
      {/* CONTACT CONTENT */}
      {/* ========================================== */}

      <section
        className="
          flex
          sm:flex-col
          lg:flex-row
          sm:gap-4
          w-full
          max-w-7xl
        "
      >

        {/* ========================================== */}
        {/* CONTACT FORM */}
        {/* ========================================== */}

        <div
          className="
            bg-background-body-2
            border
            border-gray-300
            rounded-xl
            py-6
            px-6
            flex
            flex-col
            gap-3
            hover:border-primary
            transform
            hover:-translate-y-1
            duration-200
            ease-in-out
            w-full
          "
        >

          <h2
            className="
              text-primary
              font-semibold
              sm:text-lg
            "
          >
            {form.title}
          </h2>


          <form
            action=""
            className="flex flex-col gap-4"
          >

            <FieldGroup>

              {/* NAME */}

              <Field>

                <FieldLabel htmlFor="fieldgroup-name">
                  {form.fields.name.label}
                </FieldLabel>

                <Input
                  id="fieldgroup-name"
                />

              </Field>


              {/* EMAIL */}

              <Field>

                <FieldLabel htmlFor="fieldgroup-email">
                  {form.fields.email.label}
                </FieldLabel>

                <Input
                  id="fieldgroup-email"
                  type="email"
                />

                <FieldDescription
                  className="
                    font-secondary
                    font-semibold
                    text-primary
                    sm:text-[12px]
                  "
                >
                  {form.fields.email.description}
                </FieldDescription>

              </Field>


              {/* SUBJECT */}

              <Field>

                <FieldLabel htmlFor="fieldgroup-subject">
                  {form.fields.subject.label}
                </FieldLabel>

                <Input
                  id="fieldgroup-subject"
                />

              </Field>


              {/* MESSAGE */}

              <Field>

                <FieldLabel htmlFor="fieldgroup-message">
                  {form.fields.message.label}
                </FieldLabel>

                <Textarea
                  id="fieldgroup-message"
                />

              </Field>

            </FieldGroup>


            {/* SEND BUTTON */}

            <button
              type="submit"
              className="
                transform
                hover:-translate-y-1
                duration-200
                ease-in-out
                btn-1
                gap-2
                justify-center
                items-center
                sm:text-[16px]
              "
            >

              {form.button}

              <LuSend className="sm:icon-sm" />

            </button>

          </form>

        </div>


        {/* ========================================== */}
        {/* CONTACT INFORMATION */}
        {/* ========================================== */}

        <div
          className="
            bg-background-body-2
            border
            border-gray-300
            rounded-xl
            py-6
            px-6
            flex
            flex-col
            gap-3
            hover:border-gray-400
            w-full
            transform
            hover:-translate-y-1
            duration-200
            ease-in-out
            h-fit
          "
        >

          <div className="flex flex-col gap-6">

            <BenefitCard
              bg="bg-background-body-2"
              icon="fa-location-dot"
              title={information.office.title}
              desc={information.office.description}
            />


            <BenefitCard
              bg="bg-background-body-2"
              icon="fa-phone"
              title={information.phone.title}
              desc={information.phone.description}
            />


            <BenefitCard
              bg="bg-background-body-2"
              icon="fa-envelope"
              title={information.email.title}
              desc={information.email.description}
            />

          </div>


          {/* ========================================== */}
          {/* DIVIDER */}
          {/* ========================================== */}

          <Divider
            bg="bg-background-body-2"
            padding="py-2"
          />


          {/* ========================================== */}
          {/* SOCIAL LINKS */}
          {/* ========================================== */}

          <div className="flex gap-2">

            <a
              href=""
              className="
                outline-1
                outline-gray-400
                rounded-full
                sm:icon-lg
                flex
                justify-center
                items-center
                hover:bg-muted
                hover:outline-muted
                group
                cursor-pointer
                duration-200
                ease-in-out
              "
            >
              <FaFacebookF
                className="
                  sm:icon-sm
                  text-gray-400
                  group-hover:text-ink
                "
              />
            </a>


            <a
              href=""
              className="
                outline-1
                outline-gray-400
                rounded-full
                sm:icon-lg
                flex
                justify-center
                items-center
                hover:bg-muted
                hover:outline-muted
                group
                cursor-pointer
                duration-200
                ease-in-out
              "
            >
              <FaXTwitter
                className="
                  sm:icon-sm
                  text-gray-400
                  group-hover:text-ink
                "
              />
            </a>


            <a
              href=""
              className="
                outline-1
                outline-gray-400
                rounded-full
                sm:icon-lg
                flex
                justify-center
                items-center
                hover:bg-muted
                hover:outline-muted
                group
                cursor-pointer
                duration-200
                ease-in-out
              "
            >
              <FaInstagram
                className="
                  sm:icon-sm
                  text-gray-400
                  group-hover:text-ink
                "
              />
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}