import React from "react";
import { ScanSearch, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function EmptyHistory() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-primary/20 bg-background p-12 text-center">

      <div className="flex size-24 items-center justify-center rounded-full bg-primary/10">
        <ScanSearch className="size-12 text-primary" />
      </div>

      <h2 className="mt-6 text-2xl font-bold text-primary">
        No Predictions Yet
      </h2>

      <p className="mt-3 max-w-md text-muted">
        You haven't analyzed any maize leaf images yet. Upload a leaf image to
        detect diseases and your prediction history will appear here.
      </p>

      <button onClick={()=>navigate("/detection")} className="btn-1 gap-2 mt-6">
        <Upload size={18} />
        Analyze Your First Image
      </button>

    </section>
  );
}