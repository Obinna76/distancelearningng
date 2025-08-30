import React, { useState } from "react";

const polytechnics = [
  "Federal Polytechnic Bida",
  "Plateau State Polytechnic, Barkin Ladi",
  "Auchi Polytechnic, Auchi",
  "Federal Polytechnic, Idah",
  "Federal Polytechnic, Nekede-Owerri",
  "Federal Polytechnic, Oko",
  "Akanu-Ibiam Federal Polytechnic, Unwana",
  "Imo State Polytechnic, Umuma",
  "Heritage Polytechnic, Ikot Udota, Eket",
  "Federal Polytechnic, Nasarawa",
  "Dorben Polytechnic, Bwari",
  "Federal Polytechnic, Bali",
  "Federal Polytechnic, Mubi",
  "Ramat Polytechnic, Maiduguri",
  "Federal Polytechnic, Damaturu",
  "Kano State Polytechnic, Kano",
  "Hussaini Adamu Federal Polytechnic, Kazaure",
  "Federal Polytechnic, Kaura Namoda",
  "Umaru Ali Shinkafi Polytechnic, Sokoto",
  "Kaduna Polytechnic, Kaduna",
  "Mai Idris Alooma Polytechnic, Geidam",
  "The Polytechnic, Ibadan",
  "Federal Polytechnic, Ado-Ekiti",
  "Kwara State Polytechnic, Ilorin",
  "Yaba College of Technology",
  "Osun State Polytechnic, Iree",
  "Federal Polytechnic, Ilaro",
  "Federal Polytechnic, Ede",
  "Ogun State Institute of Technology, Igbesa",
  "Osun State College of Technology, Esa-Oke",
  "Lagos State Polytechnic, Ikorodu",
  "Federal Polytechnic, Ile-Oluji",
];

export default function PolytechnicList() {
  const [search, setSearch] = useState("");

  const filteredPolytechnics = polytechnics.filter((poly) =>
    poly.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6 pt-30">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-4 text-blue-700">
          Nigerian Polytechnics
        </h1>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search polytechnic..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 mb-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* List */}
        <ul className="divide-y divide-gray-200">
          {filteredPolytechnics.length > 0 ? (
            filteredPolytechnics.map((poly, index) => (
              <li
                key={index}
                className="p-3 hover:bg-blue-50 transition rounded-md"
              >
                <span className="font-medium">{index + 1}. </span> {poly}
              </li>
            ))
          ) : (
            <p className="text-center text-gray-500 py-4">
              No polytechnic found.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}
