import React from "react";
import { LuArrowUp, LuUpload } from "react-icons/lu";
import { useTheme } from "next-themes";

import Properties from "../components/Properties";
import maizeCropCover from "../assets/maizeCrop.avif";
import Divider from "../components/Divider";
import TextUtil from "../components/TextUtil";
import PropertiesCard from "../components/PropertiesCard";
import StepCard from "../components/StepCard";
import BenefitCard from "../components/BenefitCard";
import cropCover from "../assets/cropCover.avif";
import FAQList from "@/components/FAQList";

import { useLanguage } from "@/components/LanguageContext";
import content from "../../content";

export default function Home() {
  const { theme } = useTheme();

  // ==========================================
  // LANGUAGE
  // ==========================================

  const { language } = useLanguage();

  const home = content[language].home;

  return (
    <main className="pt-18">

      {/* ========================================== */}
      {/* HERO */}
      {/* ========================================== */}

      <section className="flex items-center sm:flex-col md:flex-col lg:flex-row gap-10 bg-background-body sm:px-4 lg:px-10 pt-14">

        <div className="flex flex-col gap-4 py-10 lg:w-1/2">

          <TextUtil
            wantBeforeContent={true}
            text={home.hero.eyebrow}
          />

          <h1 className="sm:text-3xl md:text-4xl lg:text-5xl text-primary leading-tight font-semibold">
            {home.hero.title.firstLine}
            <br />
            {home.hero.title.secondLine}
          </h1>

          <p className="sm:text-lg text-secondary font-secondary">
            {home.hero.description}
          </p>

          <div className="flex items-center sm:gap-4">

            <button className="btn-1 gap-2">
              <LuUpload className="sm:icon-sm" />
              {home.hero.buttons.upload}
            </button>

            <button
              className={`btn-2 ${
                theme === "light"
                  ? ""
                  : "hover:bg-primary hover:text-background-body"
              }`}
            >
              {home.hero.buttons.learnMore}
            </button>

          </div>

          {/* STATISTICS */}

          <section className="flex flex-wrap gap-8 pt-6">

            <Properties
              value={home.hero.statistics.leavesScanned.value}
              suffix={home.hero.statistics.leavesScanned.suffix}
              text={home.hero.statistics.leavesScanned.text}
              duration={2}
            />

            <Properties
              value={home.hero.statistics.modelConfidence.value}
              decimals={home.hero.statistics.modelConfidence.decimals}
              suffix={home.hero.statistics.modelConfidence.suffix}
              text={home.hero.statistics.modelConfidence.text}
              duration={2}
            />

            <Properties
              value={home.hero.statistics.diseasesCatalogued.value}
              text={home.hero.statistics.diseasesCatalogued.text}
              duration={2}
            />

          </section>

        </div>

        <div className="rounded-2xl overflow-clip lg:w-1/2">

          <img
            src={maizeCropCover}
            alt={home.hero.imageAlt}
          />

        </div>

      </section>


      <Divider />


      {/* ========================================== */}
      {/* WHY SurkshaKavach */}
      {/* ========================================== */}

      <section className="flex justify-center flex-col items-center gap-4 bg-background-body sm:px-4 lg:px-10 sm:pb-10">

        <TextUtil
          wantBeforeContent={true}
          text={home.whySurkshaKavach.eyebrow}
        />

        <p className="text-center text-primary sm:text-2xl md:heading-xl font-semibold">
          {home.whySurkshaKavach.heading}
        </p>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {home.whySurkshaKavach.cards.map((card, index) => (
            <PropertiesCard
              key={index}
              icon={card.icon}
              title={card.title}
              desc={card.description}
            />
          ))}

        </div>

      </section>


      {/* ========================================== */}
      {/* HOW IT WORKS */}
      {/* ========================================== */}

      <section className="flex justify-center flex-col items-center gap-4 sm:px-4 lg:px-10 py-10 bg-background-body-2">

        <TextUtil
          wantBeforeContent={true}
          text={home.howItWorks.eyebrow}
        />

        <p className="text-center text-primary sm:text-2xl font-semibold md:heading-xl">
          {home.howItWorks.heading}
        </p>

        <div className="grid sm:grid-cols-1 lg:grid-cols-3 gap-4">

          {home.howItWorks.steps.map((step, index) => (
            <StepCard
              key={index}
              stepText={step.stepText}
              title={step.title}
              desc={step.description}
            />
          ))}

        </div>

      </section>


      {/* ========================================== */}
      {/* BENEFITS */}
      {/* ========================================== */}

      <section className="bg-background-body sm:px-4 lg:px-10 flex lg:flex-row sm:flex-col gap-4 items-center pb-10">

        <div className="flex flex-col gap-4 py-10 lg:w-1/2">

          <TextUtil
            wantBeforeContent={true}
            text={home.benefits.eyebrow}
          />

          <p className="text-left text-primary sm:text-2xl font-semibold md:heading-xl">
            {home.benefits.heading}
          </p>

          <div className="flex flex-col gap-4">

            {home.benefits.cards.map((card, index) => (
              <BenefitCard
                key={index}
                icon={card.icon}
                title={card.title}
                desc={card.description}
              />
            ))}

          </div>

        </div>

        <div className="rounded-2xl overflow-clip lg:w-1/2">

          <img
            src={cropCover}
            alt={home.benefits.imageAlt}
          />

        </div>

      </section>


      {/* ========================================== */}
      {/* FAQ */}
      {/* ========================================== */}

      <section className="flex flex-col justify-center gap-4 items-center py-10 bg-background-body-2">

        <TextUtil
          wantBeforeContent={true}
          text={home.faq.eyebrow}
        />

        <p className="text-left text-primary sm:text-2xl font-semibold md:heading-xl">
          {home.faq.heading}
        </p>

        <FAQList
          ques={home.faq.questions}
          ans={home.faq.answers}
        />

        <button
          className={`btn-2 gap-2 outline-0 bg-background-body-2 ${
            theme === "light"
              ? "hover:bg-primary"
              : "hover:bg-background-body"
          }`}
        >
          {home.faq.viewAll}

          <LuArrowUp className="sm:icon-sm rotate-90" />
        </button>

      </section>

    </main>
  );
}