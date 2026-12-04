import React from "react";

import leafIcon from "../assets/leafIcon.svg";

import {
  FaFacebookF,
  FaXTwitter,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

import { LuLeaf } from "react-icons/lu";
import { useTheme } from "next-themes";
import { useNavigate } from "react-router-dom";

import { useLanguage } from "./LanguageContext";
import content from "../../content";


export default function Footer() {

  const { theme } = useTheme();
  const navigate = useNavigate();

  // ==========================================
  // LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  const footer = content[language].footer;


  return (

    <footer
      className={`
        ${theme === "light"
          ? "bg-primary"
          : "bg-[#0e1f1b]"
        }
      `}
    >

      {/* ========================================== */}
      {/* CTA */}
      {/* ========================================== */}

      <section
        className="
          py-15
          flex
          flex-col
          justify-center
          items-center
          gap-2
          sm:px-4
          lg:px-10
        "
      >

        <h1
          className="
            sm:text-2xl
            md:heading-xl
            font-semibold
            text-white
            text-center
          "
        >
          {footer.cta.heading}
        </h1>


        <p
          className="
            sm:text-md
            font-secondary
            text-gray-300
            text-center
          "
        >
          {footer.cta.description}
        </p>


        <div className="flex gap-4">

          <button
            onClick={() => navigate("/detection")}
            className="
              btn-1
              shadow-muted
              shadow-[0_10px_24px_-10px_rgba(201,138,43,0.45)]
              hover:-translate-y-1
              ease-in-out
              duration-300
              hover:text-white
              hover:bg-[#af741c]
            "
          >
            {footer.cta.scanButton}
          </button>


          <button
            onClick={() => navigate("/contact-us")}
            className={`
              btn-2

              ${
                theme === "light"
                  ? "outline-white bg-primary text-white hover:bg-[#3F6B4F]"
                  : "hover:text-background-body-2"
              }
            `}
          >
            {footer.cta.contactButton}
          </button>

        </div>

      </section>


      {/* ========================================== */}
      {/* FOOTER CONTENT */}
      {/* ========================================== */}

      <section
        className="
          grid
          sm:grid-cols-1
          md:grid-cols-[2fr_1fr]
          lg:grid-cols-[2fr_1fr_1fr]
          gap-10
          sm:px-4
          lg:px-10
        "
      >

        {/* ========================================== */}
        {/* BRAND */}
        {/* ========================================== */}

        <div className="flex flex-col gap-4">

          <div className="flex items-center gap-1">

            <img
              className="sm:icon-sm md:size-6 lg:size-7"
              src={leafIcon}
              alt={footer.images.logoAlt}
            />

            <a
              href="/"
              className="
                sm:heading-lg
                text-white
                font-semibold
              "
            >
              SurkshaKavach
            </a>

          </div>


          <p
            className="
              sm:text-md
              font-secondary
              text-gray-300
              text-left
            "
          >
            {footer.brand.description}
          </p>


          {/* SOCIAL LINKS */}

          <div className="flex gap-2">

            <a
              href=""
              aria-label="Facebook"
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
              aria-label="X"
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
              aria-label="Instagram"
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


            <a
              href=""
              aria-label="YouTube"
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
              <FaYoutube
                className="
                  sm:icon-sm
                  text-gray-400
                  group-hover:text-ink
                "
              />
            </a>

          </div>

        </div>


        {/* ========================================== */}
        {/* EXPLORE */}
        {/* ========================================== */}

        <div className="flex flex-col gap-3">

          <h3
            className="
              sm:text-lg
              font-semibold
              text-white
            "
          >
            {footer.explore.title}
          </h3>


          <a
            href="/detection"
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.explore.diseaseDetection}
          </a>


          <a
            href=""
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.explore.diseaseLibrary}
          </a>


          <a
            href=""
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.explore.cropInformation}
          </a>


          <a
            href=""
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.explore.dashboard}
          </a>

        </div>


        {/* ========================================== */}
        {/* COMPANY */}
        {/* ========================================== */}

        <div className="flex flex-col gap-3">

          <h3
            className="
              sm:text-lg
              font-semibold
              text-white
            "
          >
            {footer.company.title}
          </h3>


          <a
            href="/about-us"
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.company.about}
          </a>


          <a
            href=""
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.company.faq}
          </a>


          <a
            href="/contact-us"
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.company.contact}
          </a>


          <a
            href=""
            className="
              text-gray-300
              font-secondary
              sm:text-sm
              hover:text-muted
              w-fit
            "
          >
            {footer.company.howItWorks}
          </a>

        </div>

      </section>


      {/* ========================================== */}
      {/* DIVIDER */}
      {/* ========================================== */}

      <div
        className={`
          flex
          justify-center
          items-center
          gap-4
          py-5
          sm:px-4
          lg:px-10
          ${
            theme === "light"
              ? "bg-primary"
              : "bg-[#0e1f1b]"
          }
        `}
      >

        <div
          className="
            flex-1
            h-px
            bg-[linear-gradient(to_right,#5b6a5f,transparent)]
          "
        />


        <LuLeaf
          className="
            text-secondary
            opacity-80
            sm:icon-sm
          "
        />


        <div
          className="
            flex-1
            h-px
            bg-[linear-gradient(to_left,#5b6a5f,transparent)]
          "
        />

      </div>


      {/* ========================================== */}
      {/* COPYRIGHT */}
      {/* ========================================== */}

      <section
        className="
          sm:text-sm
          text-secondary
          flex
          flex-col
          gap-4
          sm:px-4
          lg:px-10
          pb-6
          md:flex-row
          justify-center
          items-center
        "
      >

        <span>
          {footer.bottom.copyright}
        </span>

        <span>
          {footer.bottom.disclaimer}
        </span>

      </section>

    </footer>
  );
}