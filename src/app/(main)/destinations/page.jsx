import React from "react";
import { DestinationCard } from "@/components/DestinationCard";
import AddDestinationModal from "@/components/AddDestinationModal";
import { FilterDropdown } from "@/components/FilterDropdown";

const DestinationSection = async () => {
  const getDestinations = async () => {
    try {
      // আপনার API URL (নিশ্চিত হয়ে নিন আপনার ব্যাকএন্ড রান করা আছে)
      const response = await fetch("http://localhost:4000/destinations", {
        cache: "no-store",
      });
      if (!response.ok) throw new Error("Data fetch fail hoise!");
      return response.json();
    } catch (error) {
      console.error("Error:", error);
      return [];
    }
  };

  const destinations = await getDestinations();

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header Section */}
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
            <div className="self-start md:self-center">
              <AddDestinationModal />
            </div>
          </div>

          <div className="hidden md:flex gap-4">
            <FilterDropdown label="CATEGORY" />
            <FilterDropdown label="PRICE RANGE" />
            <FilterDropdown label="SORT BY" />
          </div>
        </div>

        <div className="text-sm font-medium text-gray-600 px-1">
          Showing {destinations?.length || 0} destinations
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations?.map((dest) => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>

        {destinations?.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No data found in API.
          </div>
        )}
      </div>
    </section>
  );
};

export default DestinationSection;
