import React, { useState } from "react";

import HistoryHeader from "@/components/HistoryHeader";
import SearchFilterBar from "@/components/SearchFilterBar";
import PredictionList from "@/components/PredictionList";

import greenUserImage from "../assets/userGreen.png";
import maizeLeaf from "../assets/maizeCrop.avif";

export default function PredictionHistory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All Diseases");
  const [sort, setSort] = useState("Newsest First");

  const predictions = [
    {
      id: 152,
      image: maizeLeaf,
      disease: "Rust",
      confidence: 96.84,
      date: "10 Jul 2026",

      predictions: [
        { label: "Rust", value: 96.84 },
        { label: "Healthy", value: 1.72 },
        { label: "Curvularia", value: 0.81 },
        { label: "Stripe", value: 0.42 },
        { label: "Helminthosporiosis", value: 0.15 },
        { label: "Abiotic Disease", value: 0.06 },
      ],

      prevention: [
        "Remove infected leaves immediately.",
        "Apply recommended fungicide.",
        "Avoid overhead irrigation.",
        "Inspect plants regularly.",
      ],
    },

    {
      id: 151,
      image: maizeLeaf,
      disease: "Healthy",
      confidence: 99.21,
      date: "08 Jul 2026",

      predictions: [
        { label: "Healthy", value: 99.21 },
        { label: "Rust", value: 0.42 },
        { label: "Curvularia", value: 0.18 },
        { label: "Stripe", value: 0.10 },
        { label: "Helminthosporiosis", value: 0.05 },
        { label: "Abiotic Disease", value: 0.04 },
      ],

      prevention: [
        "Continue regular monitoring.",
        "Maintain balanced irrigation.",
        "Use certified seeds.",
      ],
    },
  ];

  return (
    <main className="bg-background-body min-h-screen px-4 py-10 lg:px-16">

      <div className="mx-auto max-w-7xl space-y-8">

        <HistoryHeader
          avatar={greenUserImage}
          firstName="Anmol"
          lastName="Singh"
          email="anmol@gmail.com"
          totalScans={predictions.length}
        />

        <SearchFilterBar
          search={search}
          setSearch={setSearch}
          filter={filter}
          setFilter={setFilter}
          sort={sort}
          setSort={setSort}
        />

        <PredictionList
          predictions={predictions}
        />

      </div>

    </main>
  );
}