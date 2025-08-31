import React from "react";

export default function Sponsorship() {
  return (
    <section className="bg-gray-50 pt-40 pb-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-6">
          Sponsorship & Partnership Opportunities
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed mb-12">
          We welcome sponsorships and partnerships from organizations,
          agencies, and individuals who are committed to advancing{" "}
          <span className="font-semibold text-green-700">
            Technical and Vocational Education and Training (TVET)
          </span>{" "}
          in Nigeria. By supporting this initiative, you contribute to building
          a skilled workforce, empowering young people, and driving sustainable
          national development.
        </p>
      </div>

      {/* Why Sponsor */}
      <div className="max-w-4xl mx-auto mb-12">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          Why Sponsor?
        </h3>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>
            <span className="font-medium">Visibility & Recognition –</span>{" "}
            Sponsors will be acknowledged across official publications, program
            materials, and events.
          </li>
          <li>
            <span className="font-medium">Impact & Contribution –</span> Your
            support helps provide access to quality education, training
            facilities, and modern learning tools.
          </li>
          <li>
            <span className="font-medium">Collaboration –</span> Work closely
            with government institutions, educational bodies, and industry
            leaders.
          </li>
          <li>
            <span className="font-medium">Corporate Social Responsibility –</span>{" "}
            Align your brand with national development goals.
          </li>
        </ul>
      </div>

      {/* Sponsorship Categories */}
      

      {/* Contact Info */}
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-semibold text-green-700 mb-4">
          How to Partner with Us
        </h3>
        <p className="text-gray-700 mb-4">
          For more details or sponsorship inquiries, kindly contact:
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 text-left space-y-4">
          <p>
            <span className="font-bold">Federal Ministry of Education</span>{" "}
            (Department of Polytechnic Education and Allied Institutes) <br />
            Federal Secretariat, Phase III, Abuja.
          </p>
          <p>
            <span className="font-bold">National Board for Technical Education (NBTE)</span>{" "}
            <br />
            Plot 644, Zambezi Crescent, Maitama, Abuja.
          </p>
          <p>
            📧 <span className="font-medium">Email:</span> example@email.com <br />
            📞 <span className="font-medium">Phone:</span> +234 800 000 0000
          </p>
        </div>
      </div>
    </section>
  );
}
