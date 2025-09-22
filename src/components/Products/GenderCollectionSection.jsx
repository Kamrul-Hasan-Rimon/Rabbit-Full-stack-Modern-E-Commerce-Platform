import React from "react";
import mensCollection from "../../assets/rabbit-assets-main/assets/mens-collection.webp";
import womensCollection from "../../assets/rabbit-assets-main/assets/womens-collection.webp";
export default function GenderCollectionSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Women's Collection */}
        <div className="relative">
          <img
            src={womensCollection}
            alt="Women's Collection"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-white px-4 py-3 shadow">
            <h3 className="font-semibold text-gray-900">Women's Collection</h3>
            <a href="#" className="text-sm text-black hover:underline">
              Shop Now
            </a>
          </div>
        </div>

        {/* Men's Collection */}
        <div className="relative">
          <img
            src={mensCollection}
            alt="Men's Collection"
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-6 left-6 bg-white px-4 py-3 shadow">
            <h3 className="font-semibold text-gray-900">Men's Collection</h3>
            <a href="#" className="text-sm text-black hover:underline">
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
