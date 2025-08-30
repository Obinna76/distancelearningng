import React from "react";

export default function Hero() {
  return (
    <section className="bg-gray-100 pt-35 pb-16 text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-xl md:text-5xl font-bold text-gray-800 leading-tight">
          NATIONAL ADVOCACY AND SENSITIZATION ON IMPLEMENTATION OF OPEN DISTANCE LEARNING (ODL) FOR TECHNICAL, VOCATIONAL EDUCATION (TVET) PROGRAMMES IN POLYTECHNICS AND MONOTECHNICS

        </h1>
        <div className="mt-6 flex justify-center gap-4">
          <a href="/polytechnics"className="bg-blue-600 text-white text-xs px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Participating  <br /> Institutions
          </a>
          <a href=""className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300 text-xs transition">
            For more <br /> Information
          </a>
        </div>
      </div>
    </section>
  );
}
