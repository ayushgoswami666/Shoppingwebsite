import React from "react";

/**
 * ProductCard
 * - big image area (object-contain)
 * - centered title (two-line clamp)
 * - price line
 * - full-width "View Details" black button
 */
export default function ProductCard({ item }) {
  return (
    <div className="relative flex flex-col h-full border rounded-lg overflow-hidden bg-white">
      {/* Image area */}
      <div className="flex-1 flex items-center justify-center p-6 bg-gradient-to-b from-white to-gray-100">
        <img
          src={item.image}
          alt={item.title}
          className="max-h-64 md:max-h-72 lg:max-h-80 object-contain"
        />
      </div>

      {/* Info area */}
      <div className="px-5 py-4 bg-white">
        <h3 className="text-center font-semibold text-sm md:text-base mb-2 line-clamp-2">
          {item.title}
        </h3>

        <div className="text-center text-gray-500 mb-4">
          <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>
          <span className="text-sm text-gray-400 ml-2">USD</span>
        </div>

        <button
          className="w-full bg-black text-white py-3 rounded-md hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-black"
          type="button"
        >
          View Details
        </button>
      </div>
    </div>
  );
}
