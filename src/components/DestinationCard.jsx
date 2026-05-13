"use client";
import Image from "next/image";
import React from "react";
import EditDestinationModal from "./EditDestinationModal";
import DeleteDestinationModal from "./DeleteConfirmModal";

export const DestinationCard = ({ destination }) => {
  const {
    _id,
    destinationName,
    country,
    price,
    duration,
    imageUrl,
    rating,
    category,
  } = destination || {};

  return (
    <div className="card card-compact bg-base-100 shadow-sm border border-gray-100 rounded-2xl overflow-hidden group hover:shadow-md transition-all duration-300">
      {/* Image Section */}
      <figure className="relative h-60 w-full overflow-hidden">
        <Image
          src={imageUrl || "/images/placeholder.jpg"}
          alt={destinationName || "Destination"}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
          <span className="text-xs font-bold text-gray-800">
            {rating ? rating.toFixed(1) : "N/A"}
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-3.5 h-3.5 text-yellow-500"
          >
            <path
              fillRule="evenodd"
              d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-md">
            {category}
          </span>
        </div>
      </figure>

      <div className="card-body p-5 flex flex-col gap-3">
        {/* Location & Name */}
        <div className="flex items-center gap-1 text-gray-500">
          <span className="text-xs font-medium uppercase tracking-wider">
            {country}
          </span>
        </div>
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-xl font-bold text-gray-900 leading-tight">
            {destinationName}
          </h3>
          <div className="text-right">
            <p className="text-lg font-black text-blue-600">${price}</p>
          </div>
        </div>

        {/* Action Row: View, Edit, Delete in One Line */}
        <div className="flex items-center justify-between mt-4 border-t pt-4">
          {/* View Details Link */}
          <button className="flex items-center gap-1.5 text-gray-900 font-bold text-xs hover:text-blue-600 transition-colors">
            VIEW DETAILS
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
              className="w-3.5 h-3.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </button>

          {/* Edit & Delete Group */}
          <div className="flex items-center gap-3">
            <EditDestinationModal destination={destination} />

            <DeleteDestinationModal destination={destination} />
          </div>
        </div>
      </div>
    </div>
  );
};
