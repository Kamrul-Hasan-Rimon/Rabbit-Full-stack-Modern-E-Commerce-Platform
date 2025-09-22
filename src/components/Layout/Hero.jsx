import React from "react";
import heroimage from "../../assets/rabbit-assets-main/assets/rabbit-hero.webp";

export default function Hero() {
  return (
    <section className="relative w-full h-[90vh]">
      {/* Background Image */}
      <img
        src={heroimage}
        alt="Vacation Ready"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay (optional for readability) */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="text-white text-5xl md:text-7xl font-extrabold leading-tight">
          VACATION <br /> READY
        </h1>
        <p className="text-white text-lg md:text-xl mt-4 max-w-2xl">
          Explore our vacation-ready outfits with fast worldwide shipping.
        </p>
        <button className="mt-6 cursor-pointer px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-100 transition">
          Shop Now
        </button>
      </div>
    </section>
  );
}
