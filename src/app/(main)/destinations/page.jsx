import React from "react";
import Image from "next/image";
import { DestinationCard } from "@/components/DestinationCard";
import AddDestinationModal from "@/components/AddDestinationModal";

// Fake data for card list
const destinations = [
  {
    id: 1,
    image: "/images/bali-plane.jpg",
    rating: 4.5,
    location: "Indonesia",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
  {
    id: 2,
    image: "/images/bali-water-villas.jpg",
    rating: 4.5,
    location: "Indonesia",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
  {
    id: 3,
    image: "/images/mountain-view.jpg",
    rating: 4.5,
    location: "Nepal",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
  {
    id: 4,
    image: "/images/ancient-ruins.jpg",
    rating: 4.5,
    location: "Nepal",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
  {
    id: 5,
    image: "/images/beach-view.jpg",
    rating: 4.5,
    location: "Indonesia",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
  {
    id: 6,
    image: "/images/desert-cacti.jpg",
    rating: 4.5,
    location: "USA",
    title: "Bali Paradise",
    duration: "7 Days/6 Nights",
    price: 2700,
  },
];

const FilterDropdown = ({ label }) => (
  <div className="dropdown dropdown-bottom w-full md:w-auto">
    <div
      tabIndex={0}
      role="button"
      className="btn btn-ghost btn-md w-full md:w-auto border border-gray-300 flex justify-between gap-4 normal-case font-medium text-gray-700 bg-white"
    >
      {label}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5 opacity-60"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 8.25l-7.5 7.5-7.5-7.5"
        />
      </svg>
    </div>
    <ul
      tabIndex={0}
      className="dropdown-content z-1 menu p-2 shadow bg-base-100 rounded-box w-full md:w-52 mt-1"
    >
      <li>
        <a>Option 1</a>
      </li>
      <li>
        <a>Option 2</a>
      </li>
    </ul>
  </div>
);

const DestinationSection = () => {
  const destinationCount = destinations.length;

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section with Title and Add Button */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 border-b border-gray-200 pb-10">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="max-w-xl">
              <h1 className="text-5xl font-bold text-gray-900 leading-tight mb-3">
                Explore All Destinations
              </h1>
              <p className="text-base text-gray-600">
                Find your perfect travel experience from our curated collection
              </p>
            </div>
            {/* Add Destination Button */}
            <div className="self-start md:self-center">
              <AddDestinationModal />
            </div>
          </div>

          {/* Filters (Desktop) */}
          <div className="hidden md:flex gap-4">
            <FilterDropdown label="CATEGORY" />
            <FilterDropdown label="PRICE RANGE" />
            <FilterDropdown label="SORT BY" />
          </div>
        </div>

        {/* Info Bar */}
        <div className="text-sm font-medium text-gray-600 px-1">
          Showing {destinationCount} destinations
        </div>

        {/* Destination Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default DestinationSection;
