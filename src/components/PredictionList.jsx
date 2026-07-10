import React from "react";
import PredictionCard from "./PredictionCard";
import EmptyHistory from "./EmptyHistory";

export default function PredictionList({ predictions }) {
  if (!predictions || predictions.length === 0) {
    return <EmptyHistory />;
  }

  return (
    <section className="h-[70vh] overflow-y-auto rounded-2xl border border-primary/15 bg-background p-5 shadow-md">

      <div className="flex flex-col gap-6">

        {predictions.map((prediction) => (
          <PredictionCard
            key={prediction.id}
            prediction={prediction}
          />
        ))}

      </div>

    </section>
  );
}