import React from "react";
import { Link } from "react-router-dom";

import { TbBeach, TbMountain, TbPool } from "react-icons/tb";
import { GiIsland, GiWindmill, GiBoatFishing } from "react-icons/gi";
import { MdOutlineVilla } from "react-icons/md";

/* images */
import beach from "../assets/beach-house.webp";
import wind from "../assets/wind-mill.jpg";
import city from "../assets/iconic-city.jpg";
import country from "../assets/country-side.webp";
import pool from "../assets/pool-house.webp";
import island from "../assets/iseland-house.jpg";
import lake from "../assets/lake-front.webp";

const Catagories = () => {
  const categories = [
    { img: beach, label: "Beachfront", icon: <TbBeach />, desc: "Close to the beach" },
    { img: wind, label: "Windmills", icon: <GiWindmill />, desc: "Feel the breeze" },
    { img: city, label: "Iconic cities", icon: <MdOutlineVilla />, desc: "Modern experience" },
    { img: country, label: "Countryside", icon: <TbMountain />, desc: "Escape the city" },
    { img: pool, label: "Amazing Pools", icon: <TbPool />, desc: "Dive into luxury" },
    { img: island, label: "Islands", icon: <GiIsland />, desc: "Peaceful paradise" },
    { img: lake, label: "Lakefront", icon: <GiBoatFishing />, desc: "Lakeside views" },
  ];

  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-20">
      <div className="max-w-7xl mx-auto px-6">

        {/* heading */}
        <div className="text-center mb-14 animate-fadeIn">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Find Your Perfect Stay
          </h1>

          <p className="text-gray-500 mt-3 text-lg">
            Explore different styles of homes and locations that match your dream getaway.
          </p>
        </div>

        {/* grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {categories.map((cat, i) => (
            <Link key={i} to={`/categoryhouse/${cat.label}`}>

              <div className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition duration-500 transform hover:-translate-y-3">

                {/* image */}
                <img
                  src={cat.img}
                  alt={cat.label}
                  className="w-full h-60 object-cover transition duration-700 group-hover:scale-110"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500 flex flex-col items-center justify-center text-center px-4 backdrop-blur-sm">

                  <div className="text-5xl text-yellow-400 mb-3 animate-bounce">
                    {cat.icon}
                  </div>

                  <h3 className="text-white text-xl font-semibold tracking-wide">
                    {cat.label}
                  </h3>

                  <p className="text-gray-200 text-sm mt-1">
                    {cat.desc}
                  </p>

                </div>

              </div>

            </Link>
          ))}
        </div>

      </div>

      {/* animation style */}
      <style>
        {`
          @keyframes fadeIn {
            from{
              opacity:0;
              transform: translateY(30px);
            }
            to{
              opacity:1;
              transform: translateY(0);
            }
          }

          .animate-fadeIn{
            animation: fadeIn 1s ease forwards;
          }
        `}
      </style>

    </section>
  );
};

export default Catagories;