import React from "react";

export default function Contact() {
  return (
    <section className="flex flex-col gap-4 pb-16 pt-6 px-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-green-700">For More Information Contact:</h1>
      <ul className="list-disc list-inside text-gray-700 leading-relaxed gap-4 flex flex-col font-semibold"> 
        <li>Federal Ministry of Education Headquarters
          (Department of Polytechnic Education and Allied Institutes)
          Federal Secretariat, Phase III, Abuja, Nigeria.
        </li>
        <li>National Board for Technical Education (NBTE)
          Plot 644, Zambezi Crescent, Maitama, Abuja, Nigeria.
        </li>
      </ul>
    </section>
  );
}
