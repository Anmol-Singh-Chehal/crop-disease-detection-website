import React from "react";
import {
  CalendarDays,
  ShieldCheck,
  BadgePercent,
  Leaf,
} from "lucide-react";

export default function PredictionCard({ prediction }) {
  const isHealthy = prediction.disease === "Healthy";

  return (
    <article className="rounded-2xl border border-primary/15 bg-background shadow-md hover:shadow-xl hover:-translate-y-1 duration-300 overflow-hidden">

      {/* Header */}
      <div className="flex justify-between items-center border-b border-primary/10 px-6 py-4">

        <div>
          <h2 className="font-semibold text-primary">
            Prediction #{prediction.id}
          </h2>

          <p className="text-sm text-muted">
            Maize Leaf Disease Detection
          </p>
        </div>

        <div className="flex items-center gap-2 text-muted text-sm">
          <CalendarDays size={16} />
          {prediction.date}
        </div>

      </div>

      {/* Body */}

      <div className="grid lg:grid-cols-[260px_1fr] gap-6 p-6">

        {/* Image */}

        <div>

          <img
            src={prediction.image}
            alt="Input Leaf"
            className="w-full aspect-square rounded-xl object-cover border border-primary/15"
          />

          <p className="text-center mt-3 text-sm text-muted">
            Uploaded Leaf Image
          </p>

        </div>

        {/* Right */}

        <div className="flex flex-col gap-6">

          {/* Prediction */}

          <div>

            <h3 className="text-sm text-muted mb-2">
              Final Prediction
            </h3>

            <div className="flex items-center gap-4">

              <span
                className={`px-4 py-2 rounded-full font-semibold ${
                  isHealthy
                    ? "bg-green-500/15 text-green-600"
                    : "bg-red-500/15 text-red-500"
                }`}
              >
                {prediction.disease}
              </span>

              <div className="flex items-center gap-2 text-primary font-bold text-lg">

                <BadgePercent size={20} />

                {prediction.confidence.toFixed(2)}%

              </div>

            </div>

          </div>

          {/* Confidence Scores */}

          <div>

            <div className="flex items-center gap-2 mb-4">

              <Leaf size={18} className="text-primary" />

              <h3 className="font-semibold">
                Confidence Scores
              </h3>

            </div>

            <div className="space-y-4">

              {prediction.predictions.map((item) => (

                <div key={item.label}>

                  <div className="flex justify-between text-sm mb-1">

                    <span>{item.label}</span>

                    <span>{item.value.toFixed(2)}%</span>

                  </div>

                  <div className="h-3 rounded-full bg-background-body-2 overflow-hidden">

                    <div
                      className="h-full rounded-full bg-primary transition-all duration-700"
                      style={{
                        width: `${item.value}%`,
                      }}
                    />

                  </div>

                </div>

              ))}

            </div>

          </div>

          {/* Prevention */}

          <div className="rounded-xl bg-primary/10 border border-primary/15 p-5">

            <div className="flex items-center gap-2 mb-3">

              <ShieldCheck
                size={20}
                className="text-primary"
              />

              <h3 className="font-semibold text-primary">
                Prevention
              </h3>

            </div>

            <ul className="space-y-2 list-disc pl-5 text-secondary ">

              {prediction.prevention.map((tip, index) => (

                <li className="font-secondary" key={index}>
                  {tip}
                </li>

              ))}

            </ul>

          </div>

          {/* Footer */}

          <div className="flex flex-wrap justify-between items-center pt-4 border-t border-primary/10 text-sm text-muted">

            <p>
              <span className="font-semibold">
                Model:
              </span>{" "}
              Hybrid CNN + Swin Transformer
            </p>

            <p>
              <span className="font-semibold">
                Prediction Date:
              </span>{" "}
              {prediction.date}
            </p>

          </div>

        </div>

      </div>

    </article>
  );
}