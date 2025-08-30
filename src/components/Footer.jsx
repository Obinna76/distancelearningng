import React from "react";

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-white py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-3">
        {/* Prepared & Presented */}
        <p className="text-sm tracking-wide">
          PREPARED &amp; PRESENTED IN <span className="font-semibold">2025</span> BY THE CONSULTANT
        </p>
        <p className="text-lg font-bold">OZZIGI MULTI SERVICES LTD</p>

        {/* For Section */}
        <p className="text-sm mt-2">FOR</p>
        <p className="text-base font-semibold">
          THE FEDERAL MINISTRY OF EDUCATION
        </p>

        {/* Divider */}
        <div className="border-t border-blue-700 mt-6 pt-4">
          <p className="text-xs uppercase tracking-wide">
            Property of the Federal Ministry of Education <br />
            <span className="font-semibold">(All Rights Reserved)</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
