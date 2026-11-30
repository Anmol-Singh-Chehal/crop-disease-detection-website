import React, { useState } from "react";

import TextUtil from "@/components/TextUtil";
import ImageUploader from "../components/ImageUploader";

import {
  LuLeaf,
  LuChevronDown,
} from "react-icons/lu";

import { useLanguage } from "@/components/LanguageContext";
import content from "../../content";


export default function Detection() {

  const [cropType, setCropType] = useState("");

  // ==========================================
  // LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  const detection = content[language].detection;

  const {
    header,
    cropSelection,
    tips,
  } = detection;


  return (

    <main
      className="
        pt-18
        bg-background-body
        pb-10
      "
    >

      {/* ========================================== */}
      {/* HEADER */}
      {/* ========================================== */}

      <section
        className="
          flex
          flex-col
          gap-2
          py-10
          sm:px-4
          lg:px-10
        "
      >

        <TextUtil
          wantBeforeContent={true}
          text={header.eyebrow}
        />


        <h2
          className="
            text-left
            text-primary
            sm:text-2xl
            md:text-3xl
            lg:text-4xl
            font-semibold
            md:heading-xl
          "
        >
          {header.heading}
        </h2>


        <p
          className="
            text-left
            text-secondary
            font-secondary
          "
        >
          {header.description}
        </p>


        {/* ========================================== */}
        {/* CROP SELECTION */}
        {/* ========================================== */}

        <div
          className="
            mt-6
            w-full
            max-w-md
          "
        >

          <label
            className="
              block
              text-primary
              font-secondary
              font-semibold
              mb-2
            "
          >
            {cropSelection.label}
          </label>


          <div className="relative">

            <LuLeaf
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                size-5
                text-primary
                pointer-events-none
              "
            />


            <select
              value={cropType}
              onChange={(e) => setCropType(e.target.value)}
              className="
                appearance-none
                w-full
                bg-background-body-2
                border
                border-gray-300
                rounded-xl
                px-12
                py-4
                text-primary
                font-secondary
                outline-none
                focus:border-primary
                transition
                cursor-pointer
              "
            >

              <option value="">
                {cropSelection.placeholder}
              </option>

              <option value="maize">
                {cropSelection.maize}
              </option>

              <option value="rice">
                {cropSelection.rice}
              </option>

              <option value="eggplant">
                {cropSelection.eggplant}
              </option>

            </select>


            <LuChevronDown
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                size-5
                text-secondary
                pointer-events-none
              "
            />

          </div>


          {!cropType && (

            <p
              className="
                text-secondary
                text-sm
                font-secondary
                mt-2
              "
            >
              {cropSelection.helperText}
            </p>

          )}

        </div>

      </section>


      {/* ========================================== */}
      {/* UPLOAD + TIPS */}
      {/* ========================================== */}

      <section
        className="
          flex
          flex-col
          lg:flex-row
          gap-10
          lg:px-10
        "
      >

        <ImageUploader
          cropType={cropType}
        />


        {/* ========================================== */}
        {/* SCAN TIPS */}
        {/* ========================================== */}

        <section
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
            transform
            hover:-translate-y-1
            duration-200
            ease-in-out
            cursor-pointer
            sm:mx-4
            md:mt-0
            w-fit
            h-fit
            lg:w-1/3
          "
        >

          <h4
            className="
              text-primary
              font-semibold
              sm:text-lg
              flex
              items-center
              gap-2
            "
          >

            <i className="fa-solid fa-circle-info"></i>

            {tips.title}

          </h4>


          <ul
            className="
              text-secondary
              sm:text-md
              flex
              flex-col
              list-disc
              px-4
            "
          >

            {tips.items.map((item, index) => (

              <li
                key={index}
                className="font-secondary"
              >
                {item}
              </li>

            ))}

          </ul>

        </section>

      </section>

    </main>
  );
}