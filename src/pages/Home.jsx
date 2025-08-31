import React from "react";
import Hero from "../components/Hero";
import SponsorCard from "../components/SponsorCard";

export default function Home() {
  

  return (
    <>
  <Hero />
  <section id="home" className="bg-gray-50">
    <div className="max-w-4xl mx-auto px-1">
      <div className=" bg-white shadow-lg rounded-2xl p-4">
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800 px-10">
          TVET & Open Distance Learning in Nigeria
        </h2>
        <p className="text-gray-700 text-justify leading-relaxed">
          Technical and Vocational Education and Training (TVET) in Nigeria
          equips individuals with practical skills for employment and national
          development through polytechnics, monotechnics, and other
          institutions. To expand access, the National Board for Technical
          Education (NBTE) introduced Open Distance Learning (ODL) in 2016,
          allowing learners to study flexibly online or in hybrid formats
          without being physically present. ODL provides affordable,
          accessible, and convenient education, making it especially valuable
          for working professionals, rural learners, international students,
          and organizations training their workforce.
        </p>
      </div>
    
          
          <div>
            
              <SponsorCard/>
          
          </div>
        </div>
      </section>
    </>
  );
}
